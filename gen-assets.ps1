$ffmpeg = "C:\Users\ashu8\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.1-full_build\bin\ffmpeg.exe"
$v = "F:\web_test\web1\public\videos"
$i = "F:\web_test\web1\public\images\posters"

# Landscape 16:9 videos (8s each)
& $ffmpeg -y -f lavfi -i testsrc2=size=1280x720:rate=30:duration=8 -f lavfi -i sine=frequency=440:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/commercial-ad.mp4" -nostats -loglevel error
& $ffmpeg -y -f lavfi -i testsrc2=size=1280x720:rate=30:duration=8 -f lavfi -i sine=frequency=550:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/brand-promo.mp4" -nostats -loglevel error
& $ffmpeg -y -f lavfi -i testsrc2=size=1280x720:rate=30:duration=8 -f lavfi -i sine=frequency=660:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/cinematic-edit.mp4" -nostats -loglevel error
& $ffmpeg -y -f lavfi -i testsrc2=size=1280x720:rate=30:duration=8 -f lavfi -i sine=frequency=770:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/gaming-edit.mp4" -nostats -loglevel error
& $ffmpeg -y -f lavfi -i testsrc2=size=1280x720:rate=30:duration=8 -f lavfi -i sine=frequency=880:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/motion-graphics.mp4" -nostats -loglevel error
& $ffmpeg -y -f lavfi -i testsrc2=size=1280x720:rate=30:duration=8 -f lavfi -i sine=frequency=440:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/youtube-video.mp4" -nostats -loglevel error

# Vertical 9:16 videos (8s each)
& $ffmpeg -y -f lavfi -i testsrc2=size=720x1280:rate=30:duration=8 -f lavfi -i sine=frequency=440:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/instagram-reel.mp4" -nostats -loglevel error
& $ffmpeg -y -f lavfi -i testsrc2=size=720x1280:rate=30:duration=8 -f lavfi -i sine=frequency=550:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/social-ad.mp4" -nostats -loglevel error
& $ffmpeg -y -f lavfi -i testsrc2=size=720x1280:rate=30:duration=8 -f lavfi -i sine=frequency=660:duration=8 -c:v libx264 -pix_fmt yuv420p -crf 23 -preset fast -c:a aac -shortest "$v/youtube-short.mp4" -nostats -loglevel error

# Poster thumbnails (single frames at 1s)
$posts = @{
  "commercial-ad" = "1280x720"
  "brand-promo" = "1280x720"
  "cinematic-edit" = "1280x720"
  "gaming-edit" = "1280x720"
  "motion-graphics" = "1280x720"
  "youtube-video" = "1280x720"
  "instagram-reel" = "720x1280"
  "social-ad" = "720x1280"
  "youtube-short" = "720x1280"
}
foreach ($k in $posts.Keys) {
  $sz = $posts[$k]
  & $ffmpeg -y -f lavfi -i color=c=black:size=$sz:duration=1 -f lavfi -i testsrc2=size=$sz:rate=30:duration=1 -filter_complex "[1:v]format=rgba,colorchannelmixer=aa=0.5[ov];[0:v][ov]overlay=format=auto" -frames:v 1 "$i/$k.jpg" -nostats -loglevel error
}
Write-Host "Assets generated."
