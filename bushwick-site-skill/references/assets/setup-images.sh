#!/usr/bin/env bash
# Copies the photos captured from the live site into public/images/ with the names the build expects.
# Run from the Next.js project root:
#   bash <skill>/references/assets/setup-images.sh <skill>/assets/photos
set -euo pipefail
SRC="${1:?usage: setup-images.sh <path-to-skill>/assets/photos}"
DST="public/images"
mkdir -p "$DST"/{brand,home,featured,transformations,artists,gallery,reference}

cp "$SRC/brand/logo-bushwick-tattoo-badge.png"            "$DST/brand/logo-shield.png"
cp "$SRC/brand/og-image-bushwick-tattoo-norfolk-va.png"   "$DST/brand/og.png"

cp "$SRC/home/military-discount-poster-navy-cat.png"      "$DST/home/military-poster.png"
cp "$SRC/home/featured-01-red-hannya-mask.png"            "$DST/featured/1-hannya.png"
cp "$SRC/home/featured-02-roses-banner-names-color.png"   "$DST/featured/2-roses-names.png"
cp "$SRC/home/featured-03-traditional-black-panther.png"  "$DST/featured/3-panther.png"
cp "$SRC/home/featured-04-skull-flat-cap-roses.png"       "$DST/featured/4-skull-cap.png"

# Placeholders: these captures include the slider's BEFORE/AFTER pills and handle edge.
# Replace with the clean originals from GoHighLevel's Media Library when you have them.
for s in custom reworks; do
  cp "$SRC/home/transformations/$s-before.png" "$DST/transformations/$s-before.png"
  cp "$SRC/home/transformations/$s-after.png"  "$DST/transformations/$s-after.png"
done
cp "$SRC/home/transformations/cover-ups-before.png" "$DST/transformations/coverups-before.png"
cp "$SRC/home/transformations/cover-ups-after.png"  "$DST/transformations/coverups-after.png"

# Reference only (text/overlay baked in). The build needs the clean originals:
#   public/images/home/hero-machines-rose.(jpg|png)  and  public/images/home/cta-shop-bg.(jpg|png)
cp "$SRC/home/hero-reference-with-text-overlay.png"   "$DST/reference/hero-reference.png"
cp "$SRC/home/cta-background-reference-with-overlay.png" "$DST/reference/cta-reference.png"

# Clean originals: copied automatically once Jet drops them into assets/photos/home/.
for f in "$SRC"/home/hero-machines-rose.* "$SRC"/home/cta-shop-bg.*; do
  [ -e "$f" ] && cp "$f" "$DST/home/"
done

cp "$SRC/artists/artist-bigdaddyjaz-portrait.png"     "$DST/artists/bigdaddyjaz.png"

g() { cp "$SRC/gallery/gallery-$1.png" "$DST/gallery/$2-tattoo-norfolk-va.png"; }
g 01-gorilla-ice-cream-cone        gorilla-ice-cream-cone
g 02-tiger-head                    tiger-head
g 03-traditional-dagger            traditional-dagger
g 04-traditional-lady-head         traditional-lady-head
g 05-viking-skull                  viking-skull
g 06-traditional-pinup             traditional-pinup
g 07-alien-biomech                 alien-biomech
g 08-wizard                        wizard
g 09-traditional-lady-head-rose    traditional-lady-head-rose
g 10-traditional-ship              traditional-ship
g 11-moose                         moose
g 12-traditional-panther-head      traditional-panther-head
g 13-black-and-grey-portrait       black-and-grey-portrait
g 14-skeleton-lovers-tarot         skeleton-lovers-tarot
g 15-geometric-elephant            geometric-elephant
g 16-traditional-lantern           traditional-lantern
g 17-japanese-koi-fish             japanese-koi-fish
g 18-skull-with-flames             skull-with-flames
g 19-gorilla-ice-cream-cone-b      gorilla-ice-cream-cone-2
g 20-tiger-head-b                  tiger-head-2
g 21-jellyfish-blue                jellyfish
g 22-gorilla-with-dagger           gorilla-with-dagger
g 23-jellyfish-color               jellyfish-2
g 24-samurai-frog                  samurai-frog
g 25-hannya-mask                   hannya-mask
g 26-flaming-skull                 flaming-skull
g 27-floral-lamp                   floral-lamp

echo "Copied $(find "$DST" -type f | wc -l) files into $DST"
echo "Still needed from GoHighLevel Media Library: home/hero-machines-rose, home/cta-shop-bg, clean transformation photos, aftercare.pdf"
