Pod::Spec.new do |s|
  s.name = 'TraceFold'
  s.version = '1.0.0'
  s.summary = 'Reports the active iPhone Duo fold to Trace Mobile.'
  s.homepage = 'https://github.com/opendoor-labs/trace'
  s.license = { :type => 'Proprietary' }
  s.author = 'Trace'
  s.platform = :ios, '15.1'
  s.source = { :git => 'https://github.com/opendoor-labs/trace.git' }
  s.static_framework = true
  s.source_files = '*.swift'
  s.dependency 'ExpoModulesCore'
end
