# frozen_string_literal: true

# Report-only outdated-gem check, run by the pre-commit hook on the host:
# ruby script/outdated.rb
#
# `bundle outdated` exits non-zero when newer gems exist, which would
# fail the commit; this wrapper prints the table and a summary instead
# and exits 0. It only exits non-zero when Bundler itself errors.

require "open3"

def outdated_rows(output)
  header = output.lines.find_index { |line| line.start_with?("Gem") && line.include?("Current") }
  return nil unless header

  output.lines.drop(header + 1).reject { |line| line.strip.empty? }
end

def main
  stdout, stderr, status = Open3.capture3("bundle", "outdated")
  rows = outdated_rows(stdout)

  if status.success?
    puts "Outdated: all gems are up to date."
    return 0
  end

  if rows&.any?
    puts stdout
    puts "Outdated: #{rows.size} gem(s) have newer versions available (report-only, not blocking)."
    return 0
  end

  warn "Outdated: bundle outdated failed to run:"
  warn stderr
  1
end

exit(main)
