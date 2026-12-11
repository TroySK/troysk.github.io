require 'rack/contrib'

use Rack::Deflater
use Rack::StaticCache,
  :urls => ["/images", "/javascripts", "/stylesheets", "/fonts"],
  :root => "."

PAGES = {
  '/'            => 'index.html',
  '/privacy'     => 'privacy.html',
  '/privacy.html' => 'privacy.html',
  '/terms'       => 'terms.html',
  '/terms.html'  => 'terms.html'
}.freeze

# Only '/' serves the homepage; /index and /index.html redirect there.
REDIRECTS = %w[/index /index.html].freeze

run lambda { |env|
  path = env['PATH_INFO']
  path = path.chomp('/') if path.length > 1

  if REDIRECTS.include?(path)
    query = env['QUERY_STRING']
    location = query.nil? || query.empty? ? '/' : "/?#{query}"
    return [
      301,
      {
        'location' => location,
        'cache-control' => 'public, max-age=86400'
      },
      []
    ]
  end

  file = PAGES[path]

  if file.nil?
    return [
      404,
      {
        'content-type'  => 'text/plain',
        'cache-control' => 'public, max-age=300'
      },
      ['Not Found']
    ]
  end

  [
    200,
    {
      'content-type'  => 'text/html',
      'cache-control' => 'public, max-age=86400'
    },
    File.open(file, File::RDONLY)
  ]
}
