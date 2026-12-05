const guides = [
  {
    device: 'Apple AirTag',
    illustration: {"step": 2, "file": "cell.svg", "caption": "Seat the CR2032 with the marked positive face visible."},
    products: {"parts": [["Duracell CR2032 Â· check for AirTag compatibility on the pack", "https://duracell.com/products/cr-2032-lithium-coin-button-battery"]]}, job: 'Battery replacement', category: 'Accessories',
    model: /\bair\s?tag\b/i, symptom: /batter|dead|power|low charge|cr2032/i,
    query: 'My AirTag has a low battery', source: 'Apple Support', url: 'https://support.apple.com/en-us/102600',
    part: 'One 3 V CR2032 lithium cell labeled compatible with AirTag. Check compatibility when choosing a bitter-coated cell.',
    tools: 'Your hands and a clear work surface.',
    prep: 'Keep the tracker, cover and both coin cells out of reach of small children. Set aside a secure place for the used cell.',
    steps: ['Press the metal back down and turn it counterclockwise to its stop. Lift the cover and take out the old cell.', 'Fit the new cell with + facing you. Listen for the connection chime.', 'Line up the three cover tabs with their slots. Turn clockwise until the cover stops.'],
    check: 'Confirm the cover is secure. If there was no chime, recheck polarity and the compatibility marking.',
    factors: [2,2,2,2,1], reason: 'The loose coin cell needs ingestion precautions.'
  },
  {
    device: 'AirPods Pro',
    illustration: {"step": 2, "file": "ear-tip.svg", "caption": "Align the two oval fittings, then press at the base of the tip."},
    products: {"parts": [["Apple ear tips Â· select your Pro generation and size", "https://www.apple.com/shop/accessories/all/headphones-speakers/ear-tips"]]}, job: 'Ear tip replacement', category: 'Accessories',
    model: /\bair\s?pods? pro\b/i, symptom: /tip|seal|fit|slip|loose|fall/i,
    query: 'My AirPods Pro ear tips keep slipping', source: 'Apple Support', url: 'https://support.apple.com/en-us/119849',
    part: 'One ear tip per affected earbud, made for your AirPods Pro generation. Try the sizes from your original box before buying replacements.',
    tools: 'Clean, dry hands. A paired iPhone or iPad for the fit test.',
    prep: 'Check the generation and try a size that feels comfortable in each ear. The left and right ears may need different sizes.',
    steps: ['Hold the earbud and pull the old tip firmly from its base where it attaches.', 'Match the oval opening of the replacement to the oval connector. Press at the base until it clicks.'],
    check: 'In Bluetooth settings, open the information panel for your AirPods. Run Ear Tip Fit Test for Pro 1 or 2, or Acoustic Seal Test for Pro 3.',
    factors: [2,2,2,2,2], reason: 'The tip is an external, reversible snap fit.'
  },
  {
    device: 'Framework Laptop 13 Pro',
    illustration: {"step": 2, "file": "card.svg", "caption": "Once unlocked, slide the Expansion Card straight out along its slot."},
    products: {"parts": [["Framework USB-C Expansion Card Â· for a USB-C swap", "https://frame.work/products/usb-c-expansion-card"], ["Choose another port type", "https://frame.work/marketplace/expansion-cards"]]}, job: 'Expansion Card swap', category: 'Laptops',
    model: /\bframework (?:laptop )?13 pro\b/i, symptom: /port|card|module|hdmi|usb/i,
    query: 'How do I swap a Framework Laptop 13 Pro Expansion Card?', source: 'Framework Guides · Iroh', url: 'https://guides.frame.work/Guide/How+to+Install+and+Remove+Expansion+Cards/746',
    part: 'One Framework Expansion Card compatible with your mainboard and intended slot. Check the compatibility chart linked in the guide before ordering.',
    tools: 'Your hands and a clean surface that protects the lid.',
    prep: 'Disconnect accessories. Close the lid and place the laptop underside up.',
    steps: ['Unlock the latch for the card row. The red indicator should be visible.', 'Grip the card lip and slide it free. If it resists, check the latch.', 'Slide the compatible card in until it clicks and sits flush. Lock the row again.'],
    check: 'Check that the card stays seated as you connect and disconnect a compatible accessory.',
    factors: [2,2,2,1,2], reason: 'Slot and mainboard compatibility require a separate check.'
  }
];

guides.push(
  {
    category:'Mobiles', device:'Fairphone 5',
    illustration: {"step": 1, "file": "cover.svg", "caption": "With the back facing you, begin at the lower-right cover notch."},
    products: {"parts": [["Fairphone 5 replacement back cover", "https://www.fairphone.com/shop/fairphone-5-back-cover-267"]]}, job:'Back cover replacement',
    model:/\bfairphone\s*5\b/i, symptom:/back|rear|cover/i, query:'Replace the back cover of my Fairphone 5',
    source:'Fairphone Support', url:'https://support.fairphone.com/hc/en-us/articles/27601030187410',
    part:'One Fairphone 5 rear cover. Match the phone generation and choose the structural cover rather than a slip-on case.',
    tools:'A clean flat surface and your fingers.', prep:'Shut the phone down. If the back is lifting by itself, check for signs of battery swelling before touching it. Stop if you see swelling.',
    steps:['Rest the phone face down. Lift the cover gently at the bottom-right notch.', 'Work around the perimeter with your fingertip to release the clips.', 'Align the new cover, then press around its edges until all clips engage.'],
    check:'Inspect the entire seam. The cover should sit flush without rocking or gaps.', factors:[2,2,2,1,2], reason:'The replacement cover must match the phone generation.'
  },
  {
    category:'Mobiles', device:'iPhone 13 family',
    illustration: {"step": 1, "file": "restart.svg", "caption": "Front view. Tap volume up, tap volume down, then hold the side button."},
    products: {"tools": [["Lightning cable for a USB-C adapter", "https://www.apple.com/shop/product/muq93am/a/usb-c-to-lightning-cable-1-m"], ["20 W USB-C power adapter", "https://www.apple.com/shop/product/mwvv3am/a/20w-usb-c-power-adapter"]]}, job:'Unresponsive screen check',
    model:/\biphone\s*13\b/i, symptom:/black|froz|freez|unresponsive|turn on|dead|restart/i, query:'My iPhone 13 screen is black',
    source:'Apple Support', url:'https://support.apple.com/en-us/116940',
    part:'No replacement part is needed for this check.', tools:'A compatible Lightning cable and charger if the phone needs power.',
    prep:'Use this sequence on an iPhone 13, mini, Pro or Pro Max.',
    steps:['Briefly press volume up, then briefly press volume down.', 'Hold the side button until the Apple logo appears. This can take longer than ten seconds.', 'If the screen stays dark, charge the phone for an hour and repeat the sequence once.'],
    check:'Unlock the phone and check that the screen responds. If it stays black, arrange service before buying a display or battery.',
    factors:[2,2,2,2,2], reason:'The score describes the external restart check only.'
  },
  {
    category:'Tablets', device:'Apple iPad',
    illustration: {"step": 2, "file": "charging.svg", "caption": "Test one substitution at a time so the result identifies the suspect item."},
    products: {"tools": [["Lightning cable for a USB-C adapter", "https://www.apple.com/shop/product/muq93am/a/usb-c-to-lightning-cable-1-m"], ["USB-C cable for a USB-C port", "https://www.apple.com/shop/product/mw493am/a/60w-usb-c-charge-cable-1-m"], ["20 W USB-C power adapter", "https://www.apple.com/shop/product/mwvv3am/a/20w-usb-c-power-adapter"]]}, job:'Charging cable and adapter check',
    model:/\bipad\b/i, symptom:/charg|adapter|power cable/i, query:"My iPad won't charge",
    source:'Apple Support', url:'https://support.apple.com/en-us/102612',
    part:'Test with borrowed or spare equipment first. Replace the cable or adapter only if swapping that item restores charging.',
    tools:'A working outlet and a known-good iPad-compatible adapter and cable. Match Lightning or USB-C to the port on your iPad.',
    prep:'Let the iPad return to normal room temperature. Set damaged cables aside.',
    steps:['Connect the iPad to a working outlet using its adapter and cable. Look for a charging symbol.', 'Keeping the adapter fixed, try the known-good cable. Then test the known-good adapter with the same cable.', 'If charging still fails, follow the linked restart sequence for your iPad. Apple provides separate sequences for devices with and without a Home button.'],
    check:'Look for the lightning symbol on the battery and confirm the charge level rises. If both substitutions fail, seek diagnosis before replacing the port.',
    factors:[2,2,2,1,2], reason:'The test requires compatible charging equipment.'
  },
  {
    category:'Laptops', device:'MacBook Air',
    illustration: {"step": 2, "file": "power.svg", "caption": "Hold the power button for about ten seconds, release, then press it once."},
    products: {"tools": [["Apple 35 W adapter Â· only for MacBook Air models listed under Compatibility", "https://www.apple.com/shop/product/mw2k3am/a/35w-dual-usb-c-port-power-adapter"]]}, job:'No-power check',
    model:/\bmacbook air\b/i, symptom:/power|start|dead|turn on/i, query:"My MacBook Air won't turn on",
    source:'Apple Support', url:'https://support.apple.com/en-us/102623',
    part:'Hold off on ordering a battery. First test the external power path.',
    tools:'A working outlet and, if available, a known-good charging cable and adapter compatible with this MacBook Air.',
    prep:'Inspect the cable for damage and check both ends are firmly connected.',
    steps:['Test with the compatible spare charger if available.', 'Hold the power button (Touch ID on equipped models) for about ten seconds. Release, then press once.', 'If there is no response, disconnect accessories and repeat the power-button check.'],
    check:'A startup symbol means the Mac has power. Use the startup troubleshooting link in the source for that symptom. If the Mac remains unresponsive, contact service.',
    factors:[2,2,2,1,2], reason:'A compatible charger helps isolate an external fault.'
  },
  {
    category:'Desktops', device:'27-inch iMac (2020)',
    illustration: {"step": 2, "file": "memory.svg", "caption": "Grip the SO-DIMM at the side edges and keep fingers off the contacts."},
    products: {"parts": [["OWC 16 GB module for the 2020 27-inch iMac Â· check your planned memory configuration", "https://eshop.macsales.com/item/owc-memory-pc-21300-ddr4-2666mhz-260-pin-so-dimm?sku=OWC2666DDR4S16P"]]}, job:'Memory installation',
    model:/^(?=.*\bimac\b)(?=.*\b2020\b)(?=.*\b27\b)/i, symptom:/memory|\bram\b|dimm/i, query:'Install RAM in my 27-inch iMac (2020)',
    source:'Apple Support', url:'https://support.apple.com/en-us/108317',
    part:'For the 2020 Retina 5K 27-inch iMac: 260-pin PC4-21333 DDR4-2666 SO-DIMMs, unbuffered and nonparity. Four slots support up to 32 GB each. Prefer matched modules.',
    tools:'A clean soft towel and a stable table large enough for the display.',
    prep:'Confirm the year and screen size in About This Mac. Shut down, wait ten minutes, unplug all cables, then lower the iMac face down onto the towel.',
    steps:['Press the release above the power inlet and lift off the memory door. Use its diagram to locate the cage levers.', 'Spread the two levers outward, then pull them toward you. Handle modules by their edges. Use the source diagram for slot placement and notch orientation.', 'Seat each module evenly until it clicks. Return both levers to their locked positions and refit the door.', 'Stand the iMac upright, reconnect the cables and start it. Leave it powered while memory initializes; the display may stay dark for 30 seconds or longer.'],
    check:'Verify the expected total in About This Mac. If the Mac fails to start, follow the source’s checks for seating and compatibility.',
    factors:[2,2,2,1,1], reason:'Memory specifications and handling the display require care.'
  },
  {
    category:'Accessories', device:'Surface Slim Pen 2',
    illustration: {"step": 2, "file": "nib.svg", "caption": "Insert the narrow shaft first. The writing point stays outside the pen."},
    products: {"parts": [["Microsoft Surface Slim Pen replacement tips", "https://www.microsoft.com/en-us/d/surface-slim-pen-tips/93z8rnz3r3fn"]], "tools": [["Precision straight tweezers", "https://www.adafruit.com/product/3096"]]}, job:'Worn tip replacement',
    model:/\b(?:surface )?slim pen 2\b/i, symptom:/tip|nib/i, query:'Replace the worn tip on my Surface Slim Pen 2',
    source:'Microsoft Support', url:'https://support.microsoft.com/en-us/surface/accessories/pen/replace-surface-pen-tips',
    part:'One replacement tip explicitly compatible with Surface Slim Pen 2.',
    tools:'Fine tweezers to grip the old tip.', prep:'Lay out the replacement first. Repeatedly removing and reinserting a tip can wear the pen mechanism.',
    steps:['Grip the exposed tip and pull it straight out until the complete tip is free.', 'Insert the narrow end of the new tip and press until it locks.'],
    check:'Draw a continuous line in a pen-enabled app on your paired device and check that the tip stays seated.',
    factors:[2,2,2,1,2], reason:'Tip compatibility depends on the pen model.'
  }
);

guides.push({
  category:'Tablets', device:'Galaxy Tab A9 (SM-X110)',
    illustration: {"step": 2, "file": "sd.svg", "caption": "When the card sits in the tray, its gold contacts face down."},
    products: {"parts": [["Samsung EVO Select 128 GB microSDXC", "https://www.samsung.com/us/memory-storage/memory-card/evo-select-adapter-microsdxc-128gb-sku-mb-me128sa-am/"]], "tools": [["SIM and microSD tray eject tool Â· use the supplied pin if available", "https://www.ifixit.com/products/sim-card-eject-tool"]]}, job:'microSD card replacement',
  model:/\bsm[- ]?x110\b/i, symptom:/storage|sd|card/i,
  query:'Replace the microSD card in my Galaxy Tab A9 SM-X110', source:'Samsung · SM-X110 user manual', url:'https://device.report/m/b3a8661fe9f76006bf2fe3f7af11546392bb3c6387901c2c0734750e4dca46b9',
  part:'One compatible microSD card. Confirm the SM-X110 model in About tablet before selecting a card.',
  tools:'The tray eject pin.', prep:'Back up readable files from the old card and shut the tablet down. A new card will not contain the old files.',
  steps:['Locate the card tray and its eject hole using the manual diagram. Insert the pin squarely in the tray hole and withdraw the tray.', 'Lift the old card free. Seat the new microSD card in the recess with its gold contacts down.', 'Keep the card level and slide the tray back until flush. Power up the tablet.'],
  check:'Open My Files and check for SD card storage. If prompted to format a card that contains files you need, cancel and back it up first.',
  factors:[2,2,2,1,1], reason:'Card compatibility and protecting existing files require care.'
},{
  category:'Desktops', device:'Mac mini',
    illustration: {"step": 1, "file": "monitor.svg", "caption": "For an HDMI display, check the cable at both ends and power to both devices."},
    products: {"tools": [["Belkin HDMI cable Â· for displays with HDMI input", "https://www.apple.com/shop/product/hll52zm/a/belkin-ultra-hd-high-speed-8k-4k-hdmi-cable-2-m"]]}, job:'Power and display check',
  model:/\bmac mini\b/i, symptom:/power|start|dead|turn on|black|blank|display/i,
  query:"My Mac mini won't turn on", source:'Apple Support', url:'https://support.apple.com/en-us/102623',
  part:'No part required for the initial checks.', tools:'A working outlet, monitor and display cable.',
  prep:'Check that both the Mac and its monitor have power and that the monitor is switched on.',
  steps:['Check the display cable and both ends of the Mac power cord. If available, test another compatible power cord.', 'Hold the Mac power button for about ten seconds, release it, then press it once.', 'Disconnect nonessential accessories and retry. Keep the display connected so you can see startup activity.'],
  check:'If a symbol appears, follow the startup guidance in the source. If the Mac has power but shows nothing, follow its blank-screen guidance. Seek service if power checks fail.',
  factors:[2,2,2,2,2], reason:'The score covers the external checks only.'
});
