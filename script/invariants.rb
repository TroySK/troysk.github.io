# frozen_string_literal: true

# Regression invariants for fixes that are easy to undo accidentally.
# Plain-Ruby assertions in the style of script/smoke.rb; run via
# `docker compose run --rm web ruby script/invariants.rb`.
# Exits 1 and lists every violated invariant.

failures = []

def check(failures, desc)
  failures << desc unless yield
end

index = File.read('index.html')
main_js = File.read('javascripts/main.js')

# The full-screen .callouts layer must not swallow clicks meant for
# elements beneath it (last slide's contact card); bubbles stay clickable
# because their links (share, PDF, intro call) must keep working.
check(failures, 'callouts must pass clicks through (pointer-events: none)') do
  index.match?(/\.callouts\s*\{[^}]*pointer-events:\s*none/)
end
check(failures, 'callout bubbles must keep pointer-events: auto') do
  index.match?(/\.callout\s*\{[^}]*pointer-events:\s*auto/)
end

# Third parties (Sentry/analytics) must not be plain deferred <script>s in
# <head>; they load lazily after window load instead.
check(failures, 'sentry-browser must not be a plain deferred script tag') do
  !index.include?('<script defer src="/javascripts/sentry-browser.js">')
end
check(failures, 'lazy loader must request sentry-browser.js after load') do
  index.include?("load('/javascripts/sentry-browser.js'")
end

# style.css must start loading from <head>, not after main.js executes.
check(failures, 'style.css must be preloaded from <head>') do
  index.include?('<link rel="preload" href="/stylesheets/style.css" as="style"')
end
check(failures, 'main.js must not loadCSS style.css') do
  !main_js.include?('loadCSS("/stylesheets/style.css")')
end

# Project screenshots are WebP; the JPG originals were removed.
check(failures, 'no project screenshot may reference .jpg') do
  !index.match?(%r{(?:src|href)="[^"]*projects/[^"]*\.jpg"})
end
check(failures, 'hero image must be the WebP original') do
  index.include?('troysk_pastel.webp') && !index.include?('troysk_pastel.jpg')
end

# Auto-scroll must cache maxY instead of reading scrollHeight per frame.
check(failures, 'autoScroll must use cachedMaxY') do
  main_js.include?('cachedMaxY')
end

# Every local asset referenced by the homepage must exist on disk.
missing = []
index.scan(/(?:src|href)="(\/?[^"#]+)"/).flatten.each do |ref|
  next if ref.start_with?('http', '//', 'mailto:', 'data:')
  path = ref.sub(%r{^\./}, '').sub(%r{^/}, '')
  path = 'index.html' if path.empty?
  missing << ref if !path.include?('*') && !File.exist?(path)
end
check(failures, "referenced local assets missing: #{missing.uniq.join(', ')}") { missing.empty? }

if failures.empty?
  puts 'Invariants passed'
else
  puts 'Invariant failures:'
  failures.each { |f| puts "  - #{f}" }
  exit 1
end
