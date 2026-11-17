require 'rack/contrib'

use Rack::Deflater
use Rack::StaticCache,
  :urls => ["/images", "/javascripts", "/stylesheets", "/fonts"],
  :root => "."

PAGES = {
  '/'            => 'index.html',
  '/index'       => 'index.html',
  '/index.html'  => 'index.html',
  '/privacy'     => 'privacy.html',
  '/privacy.html' => 'privacy.html',
  '/terms'       => 'terms.html',
  '/terms.html'  => 'terms.html'
}.freeze

run lambda { |env|
  path = env['PATH_INFO']
  path = path.chomp('/') if path.length > 1
  file = PAGES[path]

  if file.nil?
    return [
      404,
      {
        'Content-Type'  => 'text/plain',
        'Cache-Control' => 'public, max-age=300'
      },
      ['Not Found']
    ]
  end

  [
    200,
    {
      'Content-Type'  => 'text/html',
      'Cache-Control' => 'public, max-age=86400'
    },
    File.open(file, File::RDONLY)
  ]
}
