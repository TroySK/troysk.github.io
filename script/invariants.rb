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

# --- SEO invariants ---

sitemap = File.read('sitemap.xml')

# Sitemap lists only canonical 200 URLs: no ignored priority/changefreq,
# and the homepage entry must match the canonical tag exactly.
check(failures, 'sitemap must not carry ignored priority/changefreq') do
  !sitemap.include?('<priority>') && !sitemap.include?('<changefreq>')
end
check(failures, 'homepage canonical must match the sitemap loc') do
  canonical = index[/<link rel="canonical" href="([^"]+)"/, 1]
  canonical && sitemap.include?("<loc>#{canonical}</loc>")
end

# Homepage <title> should fit a SERP without truncation (~60 chars).
title = index[/<title>(.*?)<\/title>/m, 1].to_s.gsub('&quot;', '"').gsub('&amp;', '&')
check(failures, "homepage title too long (#{title.length} chars)") { title.length <= 65 }

# Internal linking: every indexable subpage is linked from the homepage
# (no orphans reachable only via sitemap).
%w[/resume.html /12-in-12.html /privacy.html /terms.html].each do |page|
  check(failures, "homepage must link to #{page}") { index.include?(%(href="#{page}")) }
end

# No-JS fallback: without JavaScript every slide's content is
# display:none/opacity:0 by default, so a <noscript> stacked layout
# must override that (also serves non-rendering crawlers/AI bots).
check(failures, 'noscript fallback must unhide slides') do
  index.match?(/<noscript><style>.*\.slide\s*\{[^}]*display:\s*block/m) &&
    index.match?(/<noscript><style>.*opacity:\s*1\s*!important/m)
end

# Utility pages carry the same social/OG basics as the main pages.
%w[privacy.html terms.html].each do |page|
  html = File.read(page)
  check(failures, "#{page} must have og:title and og:url") do
    html.include?('property="og:title"') && html.include?('property="og:url"')
  end
end

# The social preview image is a real 1200x630 OG card (not whatever
# legacy illustration happened to be lying around): correct dimensions
# for feed cropping, sane weight, and declared in the metadata.
check(failures, 'og:image dimensions must be declared 1200x630') do
  index.include?('<meta property="og:image:width" content="1200">') &&
    index.include?('<meta property="og:image:height" content="630">')
end

def jpeg_dimensions(path)
  data = File.binread(path).bytes
  return nil unless data[0] == 0xFF && data[1] == 0xD8
  i = 2
  while i + 9 < data.length
    return nil unless data[i] == 0xFF
    marker = data[i + 1]
    if (0xC0..0xCF).cover?(marker) && ![0xC4, 0xC8, 0xCC].include?(marker)
      height = (data[i + 5] << 8) | data[i + 6]
      width = (data[i + 7] << 8) | data[i + 8]
      return [width, height]
    end
    i += 2 + ((data[i + 2] << 8) | data[i + 3])
  end
  nil
end

og_ref = index[/<meta property="og:image" content="https:\/\/www\.troysk\.com\/([^"]+)"/, 1]
check(failures, 'og:image file must be 1200x630 JPEG under 300KB') do
  og_ref && File.exist?(og_ref) && File.size(og_ref) <= 300_000 &&
    jpeg_dimensions(og_ref) == [1200, 630]
end

# OG card brand rules: flat pastel ground in the site's navy/orange
# palette, clean sans type (not the comic display face), and the site
# name lowercase — "TROYSK.COM" in caps is not the brand.
og_template = File.read('images/og-template.html')
check(failures, 'OG template must use lowercase troysk.com, never TROYSK.COM') do
  og_template.include?('troysk.com') && !og_template.include?('TROYSK.COM')
end
check(failures, 'OG template must not use the purple AI-gradient palette') do
  %w[#1E0F45 #3B1E6E #5B3FA8 #6E56B8].none? { |hex| og_template.upcase.include?(hex) }
end
check(failures, 'OG template must use the pastel brand ground (#F6CBD9)') do
  og_template.upcase.include?('#F6CBD9')
end
check(failures, 'OG template must not use the Komika comic face') do
  !og_template.downcase.include?('komika')
end

# The OG card also says who Troy is, not just the pitch: shipping
# history and the startup background, in his own words.
check(failures, 'OG template must carry the about line (20+ years, ex-LinkedIn, founding engineer)') do
  og_template.include?('20+ years shipping products') &&
    og_template.include?('ex-LinkedIn') &&
    og_template.include?('founding engineer')
end

# resume.html is the printable text résumé: keep it sober and readable
# with a system sans stack instead of the comic display face.
resume_page = File.read('resume.html')
check(failures, 'resume.html must not use the Komika comic face') do
  !resume_page.downcase.include?('komika')
end
check(failures, 'resume.html must use a system sans-serif stack') do
  resume_page.include?('-apple-system') && resume_page.include?('BlinkMacSystemFont')
end
check(failures, 'resume.html must cap line length for readability') do
  resume_page.match?(/main\s*\{[^}]*max-width:\s*\d+rem/)
end

if failures.empty?
  puts 'Invariants passed'
else
  puts 'Invariant failures:'
  failures.each { |f| puts "  - #{f}" }
  exit 1
end
