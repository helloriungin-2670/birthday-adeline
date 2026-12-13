import surfaces from './assets/surfaces.webp'
import cutouts from './assets/cutouts.webp'
import bgmAudio from './assets/bgm.mp3'
import atlas from './atlas.json'

export const music = {
  src: bgmAudio,
  title: 'Sweet Seventeen Adeline — Black & Silver Soirée',
}

const standing = (id, src, crop, width, depth, x = 0, mirrored = false, sway, glow) => ({
  id,
  src,
  crop,
  width,
  height: (width * crop[3]) / crop[2],
  depth,
  x,
  mirrored,
  sway,
  glow,
})

const textAnim = { type: 'clarify', dur: 1850, intensity: 0.5 }

// Google Apps Script Web App URL synced with Adeline's Google Sheet RSVP database.
export const rsvpEndpoint = 'https://script.google.com/macros/s/AKfycbxrhaAX1RsHb6jAMWAFhmzdNoNcqSgbGsfTBOzSkX-K8NX8pgLrsV3t5_o5NuRIUFpIgg/exec'

export const content = {
  envelope: {
    brand: 'riungin.id',
    initials: 'Adeline',
    subtitle: 'SWEET SEVENTEEN',
    guestPrefix: 'Kepada Yth.',
    defaultGuest: 'Tamu Undangan',
    date: '20.12.26',
    openLabel: 'Buka undangan',
    closeLabel: 'Tutup undangan',
  },
  heading: {
    eyebrow: 'SWEET SEVENTEEN',
    title: 'Adeline',
    tagline: 'A Night of Midnight & Silver',
    honoree: 'Adeline Khansa',
  },
  nameplate: {
    event: 'Sweet Seventeen',
    dateTime: 'Minggu, 20 Desember 2026 · 11.00 WIB',
    venueName: 'Hotel Sahid Surabaya',
    venueMapUrl: 'https://maps.app.goo.gl/d8TKpG1KXrHXyL5x8',
    note: 'Merupakan kebahagiaan bagi kami apabila Anda berkenan hadir\nmerayakan momen istimewa ini bersama kami.',
    signoff: 'Dresscode: Black & Silver · Adeline Khansa',
  },
  rsvp: {
    triggerLabel: 'Konfirmasi Kehadiran',
    nameLabel: 'Nama Anda',
    namePlaceholder: 'Tulis nama Anda...',
    question: 'Apakah Anda akan hadir?',
    yesLabel: 'Hadir',
    noLabel: 'Tidak Hadir',
    noteText: 'Dengan senang hati kami mengundang Anda mengenakan busana bernuansa Black & Silver.',
    submitLabel: 'Submit Konfirmasi',
    confirmedTitle: 'Anda sudah konfirmasi',
    changeLabel: 'Ubah',
  },
}

export const design = {
  id: 'birthday-adeline',
  textAnim,
  cover: {
    upperAccent: { art: cutouts, crop: atlas.coverAccent },
    art: surfaces,
    crop: atlas.backdrop,
    grain: surfaces,
    grainCrop: atlas.grain,
    seal: cutouts,
    sealCrop: atlas.seal,
    sealY: 57.5,
    color: '#1d2129',
    foil: '#e8edf5',
    initialsY: 34.0,
    subtitleY: 43.2,
    guestY: 79,
    dateY: 91.5,
    upperShape: 'polygon(0 0, 100% 0, 100% 24%, 54% 66.0%, 52% 67.1%, 50% 67.5%, 48% 67.1%, 46% 66.0%, 0 24%)',
    lowerShape: 'polygon(0 87%, 50% 42%, 100% 87%, 100% 100%, 0 100%)',
    lowerEdgeShape: 'polygon(0 87%, 50% 42%, 100% 87%, 100% 87.3%, 50% 42.3%, 0 87.3%)',
  },
  backdrop: {
    art: surfaces,
    crop: atlas.backdrop,
    eyebrowInk: '#cdd6e3',
    titleInk: '#f7f9fd',
    taglineInk: '#d5dde9',
    honoreeInk: '#eef2f9',
  },
  floor: {
    art: surfaces,
    crop: atlas.floor,
  },
  layers: [
    // Couture 3D pop-up composition:
    // 1) Elevated 3-tier Black & Silver bow cake + tiara & disco balls higher toward the silver arch
    // 2) Glowing Black & Silver neon marquee "17" standing proudly in front of the cake pedestal
    // 3) Symmetrical glossy black & chrome-silver balloon & white rose urns framing left & right
    standing('adeline-couture-cake', cutouts, atlas.main, 228, 78, 0),
    standing('adeline-neon-17', cutouts, atlas.neon17, 108, 162, 0, false, undefined, true),
    standing('adeline-balloon-urn', cutouts, atlas.flowers, 84, 215, -138, false, 1.1),
    standing('adeline-balloon-urn', cutouts, atlas.flowers, 84, 215, 138, true, 1.1),
  ],
  nameplate: {
    art: cutouts,
    crop: atlas.plate,
    width: 300,
    height: 186,
    fields: [
      { key: 'event', y: 24.5, size: 0.068, ink: '#f7f9fd', font: 'display-name' },
      { key: 'dateTime', y: 37.5, size: 0.032, ink: '#dde4ef', font: 'serif', tracking: '.015em' },
      { key: 'venueName', kind: 'location', mapKey: 'venueMapUrl', y: 48.0, size: 0.0295, ink: '#ffffff', font: 'caps', tracking: '.05em' },
      { key: 'note', y: 59.5, size: 0.0275, ink: '#cdd5e2', font: 'note' },
      { key: 'signoff', y: 76.0, size: 0.026, ink: '#eef2f8', font: 'signoff' },
    ],
  },
}
