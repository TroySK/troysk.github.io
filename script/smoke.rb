# frozen_string_literal: true

# Smoke test for the Rack preview app (config.ru), run by the
# pre-commit hook: bundle exec ruby script/smoke.rb
#
# Boots the app via Rack::Builder + MockRequest (no server port) and
# asserts the mapped pages and static assets respond 200. This is the
# test suite for this static site; there is no browser E2E suite
# (scripts/check-links.sh checks the live deployment weekly via
# GitHub Actions instead — it needs the network, so it stays out of
# the pre-commit hook).

require "rack"

app, = Rack::Builder.parse_file("config.ru")
request = Rack::MockRequest.new(app)

paths = ["/", "/index", "/index.html", "/privacy", "/terms", "/stylesheets/style.css"]
failures = paths.reject do |path|
  status = request.get(path).status
  puts "#{path} -> #{status}"
  status == 200
end

if failures.any?
  warn "Smoke test FAILED: #{failures.join(', ')} did not return 200"
  exit 1
end

puts "Smoke test passed (#{paths.size} paths)"
