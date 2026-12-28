#!/bin/zsh
# The home hero's film (owner, December 28 2026, after angeluspavingstones.com): the owner's complete film first, then slow camera moves over
# photos of finished jobs, joined by quick blurred cuts. The loop has no jump: the last cut lands on the film's first frame.
#   FFMPEG=/path/to/ffmpeg MASTER=~/Movies/home-hero-final.mp4 WORK=/tmp/hero-film scripts/hero-film/build.sh   (npm ffmpeg-static has the program)
# Writes public/videos/home-hero-full.webm, home-hero-full-h264.mp4 and public/images/home-hero-full-poster.webp (its first frame, needs sharp).
set -e
F=${FFMPEG:-ffmpeg}; W=${WORK:?}; M=${MASTER:?}; P=public/images/projects; mkdir -p $W; W=${W:A}
CUT=0.45 PHOTO=3.7
GRADE='curves=all=0/0 0.25/0.235 0.75/0.77 1/1,vibrance=intensity=0.17'
# photo name file top(0-1, which part of the picture's height) zoom-from zoom-to x-from x-to
photo() {
  local n=$(( PHOTO*30 )); n=${n%.*}
  $F -v error -y -loop 1 -i $P/$2 -vf "crop=iw:iw*9/16:0:(ih-iw*9/16)*${3},scale=6400:3600:flags=lanczos,zoompan=z='$4+($5-$4)*(1-cos(PI*on/$n))/2*0.5+($5-$4)*on/$n*0.5':x='(iw-iw/zoom)*($6+($7-$6)*on/${n})':y='(ih-ih/zoom)*0.5':d=${n}:s=1600x900:fps=30,vibrance=intensity=0.1,format=yuv420p" -frames:v $n -c:v libx264 -crf 12 -preset veryfast $W/$1.mp4
}
# the owner's whole film, 28 s, graded: a soft contrast curve, a little color, the teal cast out of the tear-off shot, the gray finished roofs brighter
$F -v error -y -i $M -an -vf "scale=1600:900:flags=lanczos,$GRADE,colorbalance=rm=0.06:bm=-0.07:rh=0.04:bh=-0.05:enable='between(t,5.2,7.2)',eq=brightness=0.035:contrast=1.06:enable='between(t,18.7,25.3)',unsharp=3:3:0.35,fps=30,format=yuv420p" -c:v libx264 -crf 12 -preset veryfast $W/00.mp4 &
photo 01 tile-flat-roofing-in-mid-wilshire-90019/mid-wilshire-tile-flat-roof-8.webp .5 1.16 1 .3 .7 &
photo 02 flat-roof-replacement-south-pasadena-91030/flat-south-pasadena-91030-04.webp .55 1 1.14 .2 .8 &
photo 03 tile-to-shingle-flat-roof-conversion-riverside-92505/tile-shingle-flat-riverside-92505-01.webp .5 1.16 1 .8 .3 &
wait
photo 04 shingle-roof-replacement-ladera-heights-90056/shingle-ladera-heights-90056-01.webp .3 1.02 1.16 .7 .2 &
photo 05 townhome-flat-roof-replacement-west-hollywood-90046/flat-west-hollywood-90046-38.webp .5 1.16 1.01 .2 .6 &
photo 06 shingle-roof-replacement-placentia-92870/shingle-placentia-92870-01.webp .4 1 1.14 .3 .7 &
wait
# the film's first frame, held for the last cut, so the loop starts again without a jump
$F -v error -y -i $W/00.mp4 -vf "trim=end_frame=1,tpad=stop_mode=clone:stop_duration=1,fps=30" -frames:v 15 -c:v libx264 -crf 12 -preset veryfast $W/07.mp4
# join: every cut starts CUT seconds before the shot ends
typeset -a in; g='' prev='[0:v]' t=0; i=0
for f in 00 01 02 03 04 05 06 07; do
  in+=(-i $W/$f.mp4); d=$($F -i $W/$f.mp4 2>&1 | sed -n 's/.*Duration: 00:00:\([0-9.]*\).*/\1/p')
  if (( i > 0 )); then o=$(( t-CUT )); g+="${prev}[${i}:v]xfade=transition=hblur:duration=${CUT}:offset=${o}[v${i}];"; prev="[v$i]"; (( t = o + d )); last=$o; else t=$d; fi
  (( i += 1 ))
done
$F -v error -y $in -filter_complex "${g}${prev}trim=end=$(( last+CUT )),setpts=PTS-STARTPTS[o]" -map '[o]' -r 30 -c:v libx264 -crf 10 -preset veryfast $W/film.mp4
$F -v error -y -i $W/film.mp4 -c:v libx264 -crf ${H264_CRF:-33} -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart public/videos/home-hero-full-h264.mp4 &
$F -v error -y -i $W/film.mp4 -c:v libvpx-vp9 -b:v 0 -crf ${VP9_CRF:-45} -row-mt 1 -tile-columns 2 -threads 8 -cpu-used 3 public/videos/home-hero-full.webm &
$F -v error -y -i $W/film.mp4 -frames:v 1 $W/poster.png
node -e "require('sharp')('$W/poster.png').webp({quality:78}).toFile('public/images/home-hero-full-poster.webp')"
wait; ls -la public/videos/home-hero-full* public/images/home-hero-full*
