# Prepares a copy of the compiler's Specification folder for Jekyll.
# The specification files carry no front matter in the compiler repository, so this adds it
# to the copy: the title is the file's first heading, the order is the order of Overview.md.
# It also writes the folder's index page from the table in Overview.md.
#
# Usage: ruby tools/spec_front_matter.rb <specification folder> <Overview.md>
require 'json'

spec_dir, overview_path = ARGV
abort 'Usage: spec_front_matter.rb <specification folder> <Overview.md>' unless spec_dir && overview_path

# Rows of the specification table: | [Modules.md](Specification/Modules.md) | Covers |
rows = File.read(overview_path, encoding: 'utf-8').scan(/^\|\s*\[[^\]]*\]\(Specification\/([^)]+\.md)\)\s*\|\s*(.*?)\s*\|\s*$/)
order = rows.map(&:first)

titles = {}
files = Dir.children(spec_dir).select { |name| name.end_with?('.md') && name != 'index.md' }.sort
files.sort_by! { |name| [order.index(name) || order.size, name] }
files.each_with_index do |name, position|
	path = File.join(spec_dir, name)
	text = File.read(path, encoding: 'utf-8')
	next if text.start_with?('---')
	heading = text[/^# +(.+?)\s*$/, 1] || File.basename(name, '.md')
	titles[name] = heading.delete('`')
	front = "---\ntitle: #{titles[name].to_json}\nnav_order: #{(position + 1) * 10}\n---\n\n"
	File.write(path, front + text)
end

index_path = File.join(spec_dir, 'index.md')
unless File.exist?(index_path)
	lines = [
		"---", "title: Overview", "nav_order: 0", "---", "",
		"# Ez language specification", "",
		"The specification holds the formal rules of Ez, one page per feature category. " \
		"It is the authority: the [documentation](../Docs/) explains intent and links here for the rules.", "",
		"| Page | Covers |", "|---|---|"
	]
	files.each do |name|
		covers = rows.find { |row| row.first == name }&.last || ''
		lines << "| [#{titles[name] || File.basename(name, '.md')}](#{name}) | #{covers} |"
	end
	File.write(index_path, lines.join("\n") + "\n")
end
