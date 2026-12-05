// Each shared procedure is indexed only for the explicitly listed models.
const procedures = [
{
  "job": "Galaxy frozen-device restart",
  "models": ["Galaxy S8", "Galaxy S8+", "Galaxy S9", "Galaxy S9+", "Galaxy S10e", "Galaxy S10", "Galaxy S10+", "Galaxy S10 5G", "Galaxy S10 Lite", "Galaxy S20", "Galaxy S20+", "Galaxy S20 Ultra", "Galaxy S20 FE", "Galaxy S21", "Galaxy S21+", "Galaxy S21 Ultra", "Galaxy S21 FE", "Galaxy S22", "Galaxy S22+", "Galaxy S22 Ultra", "Galaxy S23", "Galaxy S23+", "Galaxy S23 Ultra", "Galaxy S23 FE", "Galaxy S24", "Galaxy S24+", "Galaxy S24 Ultra", "Galaxy S24 FE", "Galaxy S25", "Galaxy S25+", "Galaxy S25 Ultra", "Galaxy S25 Edge", "Galaxy A10", "Galaxy A11", "Galaxy A12", "Galaxy A13", "Galaxy A14", "Galaxy A15", "Galaxy A16", "Galaxy A20", "Galaxy A21", "Galaxy A22", "Galaxy A23", "Galaxy A24", "Galaxy A25", "Galaxy A26", "Galaxy A30", "Galaxy A31", "Galaxy A32", "Galaxy A33", "Galaxy A34", "Galaxy A35", "Galaxy A36", "Galaxy A50", "Galaxy A51", "Galaxy A52", "Galaxy A52s", "Galaxy A53", "Galaxy A54", "Galaxy A55", "Galaxy A56", "Galaxy A70", "Galaxy A71", "Galaxy A72", "Galaxy A73", "Galaxy Note8", "Galaxy Note9", "Galaxy Note10", "Galaxy Note10+", "Galaxy Note20", "Galaxy Note20 Ultra", "Galaxy Z Flip", "Galaxy Z Flip 3", "Galaxy Z Flip 4", "Galaxy Z Flip 5", "Galaxy Z Flip 6", "Galaxy Z Fold 2", "Galaxy Z Fold 3", "Galaxy Z Fold 4", "Galaxy Z Fold 5", "Galaxy Z Fold 6"],
  "category": "Mobiles",
  "source": "Samsung Support",
  "url": "https://www.samsung.com/us/support/troubleshoot/TSG10001468/",
  "keywords": "frozen|freeze|freezes|unresponsive|stuck|restart|not responding",
  "prep": "Remove a case if it blocks either button. Use a normal restart if the screen responds.",
  "steps": [
    "Hold the side/power key and volume down together for at least seven seconds.",
    "Release when the device vibrates and the Samsung logo appears."
  ],
  "check": "Unlock and test touch input. For a blank device with no response, use the charging checks in the source.",
  "illustration": {
    "step": 1,
    "file": "galaxy-frozen-device-restart.svg",
    "caption": "Side + volume down → Hold together → Release at logo"
  }
},
{
  "job": "Galaxy frozen-device restart",
  "models": ["Galaxy Tab A7", "Galaxy Tab A7 Lite", "Galaxy Tab A8", "Galaxy Tab A9", "Galaxy Tab A9+", "Galaxy Tab S4", "Galaxy Tab S5e", "Galaxy Tab S6", "Galaxy Tab S6 Lite", "Galaxy Tab S7", "Galaxy Tab S7+", "Galaxy Tab S7 FE", "Galaxy Tab S8", "Galaxy Tab S8+", "Galaxy Tab S8 Ultra", "Galaxy Tab S9", "Galaxy Tab S9+", "Galaxy Tab S9 Ultra", "Galaxy Tab S9 FE", "Galaxy Tab S9 FE+", "Galaxy Tab S10+", "Galaxy Tab S10 Ultra", "Galaxy Tab Active3", "Galaxy Tab Active4 Pro", "Galaxy Tab Active5"],
  "category": "Tablets",
  "source": "Samsung Support",
  "url": "https://www.samsung.com/us/support/troubleshoot/TSG10001468/",
  "keywords": "frozen|freeze|freezes|unresponsive|stuck|restart|not responding",
  "prep": "Remove a case if it blocks either button. Use a normal restart if the screen responds.",
  "steps": [
    "Hold the side/power key and volume down together for at least seven seconds.",
    "Release when the device vibrates and the Samsung logo appears."
  ],
  "check": "Unlock and test touch input. For a blank device with no response, use the charging checks in the source.",
  "illustration": {
    "step": 1,
    "file": "galaxy-frozen-device-restart.svg",
    "caption": "Side + volume down → Hold together → Release at logo"
  }
},
{
  "job": "Pixel frozen-screen recovery",
  "models": ["Pixel 2", "Pixel 2 XL", "Pixel 3", "Pixel 3 XL", "Pixel 3a", "Pixel 3a XL", "Pixel 4", "Pixel 4 XL", "Pixel 4a", "Pixel 4a 5G", "Pixel 5", "Pixel 5a", "Pixel 6", "Pixel 6 Pro", "Pixel 6a", "Pixel 7", "Pixel 7 Pro", "Pixel 7a", "Pixel Fold", "Pixel 8", "Pixel 8 Pro", "Pixel 8a", "Pixel 9", "Pixel 9 Pro", "Pixel 9 Pro XL", "Pixel 9 Pro Fold", "Pixel 9a", "Pixel 10", "Pixel 10 Pro", "Pixel 10 Pro XL", "Pixel 10 Pro Fold"],
  "category": "Mobiles",
  "source": "Google Pixel Help",
  "url": "https://support.google.com/pixelphone/answer/6377386",
  "keywords": "frozen|freeze|freezes|unresponsive|stuck|restart|not responding",
  "prep": "Use this check for a frozen phone with its screen on.",
  "steps": [
    "Hold the power button for about 60 seconds to restart the phone.",
    "After unlocking, check Settings for a system update if freezing recurs."
  ],
  "check": "Try the affected app again. The source includes safe-mode checks to isolate downloaded apps.",
  "illustration": {
    "step": 1,
    "file": "pixel-frozen-screen-recovery.svg",
    "caption": "Screen frozen on → Hold power → Test after restart"
  }
},
{
  "job": "Surface power-button recovery",
  "models": ["Surface Laptop 2", "Surface Laptop 3", "Surface Laptop 4", "Surface Laptop 5", "Surface Laptop 6", "Surface Laptop 7", "Surface Laptop Go", "Surface Laptop Go 2", "Surface Laptop Go 3", "Surface Laptop Studio", "Surface Laptop Studio 2", "Surface Book 2", "Surface Book 3"],
  "category": "Laptops",
  "source": "Microsoft Support",
  "url": "https://support.microsoft.com/en-us/surface/drivers-firmware/force-a-shutdown-and-restart-your-surface",
  "keywords": "frozen|freeze|freezes|unresponsive|stuck|restart|not responding",
  "prep": "Try a standard shutdown first. A forced restart can discard unsaved work.",
  "steps": [
    "Hold power through shutdown and startup until the Windows logo appears, around 20 seconds.",
    "Release the button at the logo and let Windows load."
  ],
  "check": "Sign in and check the behavior that prompted the restart.",
  "illustration": {
    "step": 1,
    "file": "surface-power-button-recovery.svg",
    "caption": "Hold power → Windows logo → Release"
  }
},
{
  "job": "Surface power-button recovery",
  "models": ["Surface Pro 5", "Surface Pro 6", "Surface Pro 7", "Surface Pro 7+", "Surface Pro 8", "Surface Pro 9", "Surface Pro 10", "Surface Pro 11", "Surface Pro X", "Surface Go", "Surface Go 2", "Surface Go 3", "Surface Go 4"],
  "category": "Tablets",
  "source": "Microsoft Support",
  "url": "https://support.microsoft.com/en-us/surface/drivers-firmware/force-a-shutdown-and-restart-your-surface",
  "keywords": "frozen|freeze|freezes|unresponsive|stuck|restart|not responding",
  "prep": "Try a standard shutdown first. A forced restart can discard unsaved work.",
  "steps": [
    "Hold power through shutdown and startup until the Windows logo appears, around 20 seconds.",
    "Release the button at the logo and let Windows load."
  ],
  "check": "Sign in and check the behavior that prompted the restart.",
  "illustration": {
    "step": 1,
    "file": "surface-power-button-recovery.svg",
    "caption": "Hold power → Windows logo → Release"
  }
},
{
  "job": "Surface power-button recovery",
  "models": ["Surface Studio", "Surface Studio 2", "Surface Studio 2+"],
  "category": "Desktops",
  "source": "Microsoft Support",
  "url": "https://support.microsoft.com/en-us/surface/drivers-firmware/force-a-shutdown-and-restart-your-surface",
  "keywords": "frozen|freeze|freezes|unresponsive|stuck|restart|not responding",
  "prep": "Try a standard shutdown first. A forced restart can discard unsaved work.",
  "steps": [
    "Hold power through shutdown and startup until the Windows logo appears, around 20 seconds.",
    "Release the button at the logo and let Windows load."
  ],
  "check": "Sign in and check the behavior that prompted the restart.",
  "illustration": {
    "step": 1,
    "file": "surface-power-button-recovery.svg",
    "caption": "Hold power → Windows logo → Release"
  }
},
{
  "job": "Earlier Surface two-button recovery",
  "models": ["Surface Pro 2", "Surface Pro 3", "Surface Pro 4", "Surface RT", "Surface 2", "Surface 3"],
  "category": "Tablets",
  "source": "Microsoft Support",
  "url": "https://support.microsoft.com/en-us/surface/drivers-firmware/force-a-shutdown-and-restart-your-surface",
  "keywords": "frozen|freeze|freezes|unresponsive|stuck|restart|not responding",
  "prep": "Try normal shutdown first. This sequence is for the listed older models.",
  "steps": [
    "Hold volume up and power together for at least 15 seconds, even if the logo briefly appears.",
    "Release both and wait ten seconds. Press power once."
  ],
  "check": "Check for the Surface logo and test touch input after sign-in.",
  "illustration": {
    "step": 1,
    "file": "earlier-surface-two-button-recovery.svg",
    "caption": "Power + volume up → Wait 10 seconds → Press power"
  }
},
{
  "job": "Dell preboot hardware test",
  "models": ["Latitude 5300", "Latitude 5310", "Latitude 5320", "Latitude 5330", "Latitude 5400", "Latitude 5410", "Latitude 5420", "Latitude 5430", "Latitude 5440", "Latitude 5450", "Latitude 5500", "Latitude 5510", "Latitude 5520", "Latitude 5530", "Latitude 5540", "Latitude 7300", "Latitude 7310", "Latitude 7320", "Latitude 7330", "Latitude 7400", "Latitude 7410", "Latitude 7420", "Latitude 7430", "Latitude 7440", "Latitude 7490", "XPS 13 9300", "XPS 13 9310", "XPS 13 9320", "XPS 13 9340", "XPS 15 9500", "XPS 15 9510", "XPS 15 9520", "XPS 15 9530", "XPS 17 9700", "XPS 17 9710", "XPS 17 9720", "XPS 17 9730", "Precision 5540", "Precision 5550", "Precision 5560", "Precision 5570", "Precision 5580", "Precision 7540", "Precision 7550", "Precision 7560", "Precision 7570", "Precision 7740", "Precision 7750", "Precision 7760", "Precision 7770"],
  "category": "Laptops",
  "source": "Dell Support",
  "url": "https://www.dell.com/support/kbdoc/en-us/000181163",
  "keywords": "boot|diagnostic|hardware|startup|disk|memory|crash",
  "prep": "The computer must reach the Dell logo. On a laptop, connect its normal AC adapter.",
  "steps": [
    "Tap F12 during the Dell logo to open the one-time boot menu.",
    "Choose Diagnostics and let the quick test finish. Respond to display prompts if shown.",
    "Record any error and validation codes before exiting."
  ],
  "check": "Use a reported code to guide service. A passing quick test can miss intermittent faults.",
  "illustration": {
    "step": 1,
    "file": "dell-preboot-hardware-test.svg",
    "caption": "Dell logo → F12 menu → Diagnostics"
  }
},
{
  "job": "Dell preboot hardware test",
  "models": ["OptiPlex 3040", "OptiPlex 3050", "OptiPlex 3060", "OptiPlex 3070", "OptiPlex 3080", "OptiPlex 3090", "OptiPlex 5040", "OptiPlex 5050", "OptiPlex 5060", "OptiPlex 5070", "OptiPlex 5080", "OptiPlex 5090", "OptiPlex 7040", "OptiPlex 7050", "OptiPlex 7060", "OptiPlex 7070", "OptiPlex 7080", "OptiPlex 7090", "XPS Desktop 8930", "XPS Desktop 8940", "XPS Desktop 8950", "XPS Desktop 8960", "Precision Tower 3620", "Precision Tower 5820", "Precision Tower 7820", "Precision Tower 7920"],
  "category": "Desktops",
  "source": "Dell Support",
  "url": "https://www.dell.com/support/kbdoc/en-us/000181163",
  "keywords": "boot|diagnostic|hardware|startup|disk|memory|crash",
  "prep": "The computer must reach the Dell logo. On a laptop, connect its normal AC adapter.",
  "steps": [
    "Tap F12 during the Dell logo to open the one-time boot menu.",
    "Choose Diagnostics and let the quick test finish. Respond to display prompts if shown.",
    "Record any error and validation codes before exiting."
  ],
  "check": "Use a reported code to guide service. A passing quick test can miss intermittent faults.",
  "illustration": {
    "step": 1,
    "file": "dell-preboot-hardware-test.svg",
    "caption": "Dell logo → F12 menu → Diagnostics"
  }
},
{
  "job": "ThinkPad LCD self-test",
  "models": ["ThinkPad X390 Yoga", "ThinkPad X390", "ThinkPad T490s", "ThinkPad T490", "ThinkPad T590", "ThinkPad P53s", "ThinkPad L390", "ThinkPad L390 Yoga", "ThinkPad L490", "ThinkPad L590", "ThinkPad X1 Carbon Gen 7", "ThinkPad X1 Yoga Gen 4", "ThinkPad T495", "ThinkPad X395", "ThinkPad T495s"],
  "category": "Laptops",
  "source": "Lenovo Support",
  "url": "https://support.lenovo.com/us/en/solutions/ht514978",
  "keywords": "lcd|screen|display|colour|color|black",
  "prep": "Shut down the computer and connect its AC adapter.",
  "steps": [
    "Press Fn, left Ctrl and power together.",
    "Watch for at least five full-screen colors. The test ends after roughly 20 seconds."
  ],
  "check": "Note any lines or missing areas that persist across colors. Record them for service.",
  "illustration": {
    "step": 2,
    "file": "thinkpad-lcd-self-test.svg",
    "caption": "Fn + left Ctrl → Press power → Inspect colors"
  }
},
{
  "job": "Watch band replacement",
  "models": ["Apple Watch Series 1", "Apple Watch Series 2", "Apple Watch Series 3", "Apple Watch Series 4", "Apple Watch Series 5", "Apple Watch Series 6", "Apple Watch Series 7", "Apple Watch Series 8", "Apple Watch Series 9", "Apple Watch Series 10", "Apple Watch Series 11", "Apple Watch SE 2", "Apple Watch SE 3", "Apple Watch Ultra", "Apple Watch Ultra 2", "Apple Watch Ultra 3"],
  "category": "Accessories",
  "source": "Apple Support",
  "url": "https://support.apple.com/guide/watch/apd3cc13d48f/watchos",
  "keywords": "strap|band|clasp",
  "prep": "Read the case size on the watch and check the band listing. This sequence covers standard slide-in Sport Bands.",
  "steps": [
    "Rest the watch face down on a clean soft surface. Hold the band-release button and slide that half sideways. Repeat at the other end.",
    "Slide each replacement half into its slot until it locks. If it binds, stop and check the orientation."
  ],
  "check": "Gently pull each half sideways without pressing release. Wear the watch only if both are secure.",
  "part": "One Sport Band listed for your case size.",
  "tools": "Hands and a clean soft cloth.",
  "products": {
    "parts": [
      [
        "Apple bands by case size",
        "https://www.apple.com/shop/watch/bands"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    2
  ],
  "reason": "Confirm the replacement fits the exact model before ordering.",
  "illustration": {
    "step": 1,
    "file": "watch-band-replacement.svg",
    "caption": "Hold release → Slide sideways → Check lock"
  }
},
{
  "job": "Earcup cushion replacement",
  "models": ["Bose QuietComfort 35", "Bose QuietComfort 35 II"],
  "category": "Accessories",
  "source": "Bose Support",
  "url": "https://support.bose.com/article/qc35ii-headphonearn-replacing-the-ear-cushions---ka08c000001bubvaaa",
  "keywords": "pad|cushion|foam|earcup",
  "prep": "Check the model inside the headband. Set the powered-off headphones on a clean surface.",
  "steps": [
    "Pull one worn cushion away until its mounting rim clears every earcup tab.",
    "If the inner fabric needs replacement, follow the source before fitting the cushion. Align the new oval rim and work it under every tab."
  ],
  "check": "Run a finger around the rim and listen for an even seal on each side.",
  "part": "A pair of QC35-compatible ear cushions.",
  "tools": "Clean hands.",
  "products": {
    "parts": [
      [
        "Bose QC35 ear cushion kit",
        "https://www.bose.com/p/accessories/quietcomfort-35-headphones-ear-cushion-kit/CMWB-QC35-SCRIM-CUSHIONKIT.html"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    2
  ],
  "reason": "Confirm the replacement fits the exact model before ordering.",
  "illustration": {
    "step": 1,
    "file": "earcup-cushion-replacement.svg",
    "caption": "Release old rim → Align oval → Seat under tabs"
  }
},
{
  "job": "Mouse AA battery replacement",
  "models": ["Logitech M185"],
  "category": "Accessories",
  "source": "Logitech Support",
  "url": "https://support.logi.com/hc/en-us/articles/360023241914",
  "keywords": "batter|dead|power|cursor",
  "prep": "Turn the mouse off and find the battery door underneath.",
  "steps": [
    "Open the door and lift the used AA cell out.",
    "Match the new cell to the polarity marks inside the compartment. Close the door and switch on."
  ],
  "check": "Move the mouse with its receiver connected and check the pointer.",
  "part": "One fresh alkaline AA battery.",
  "tools": "Hands only.",
  "products": {
    "parts": [
      [
        "Alkaline batteries · select AA",
        "https://duracell.com/product-group/coppertop-battery"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    2
  ],
  "reason": "Confirm the replacement fits the exact model before ordering.",
  "illustration": {
    "step": 1,
    "file": "mouse-aa-battery-replacement.svg",
    "caption": "Open door → Match + and − → Test pointer"
  }
},
{
  "job": "Mouse AA battery replacement",
  "models": ["Logitech M170", "Logitech M171", "Logitech B170"],
  "category": "Accessories",
  "source": "Logitech Support",
  "url": "https://support.logi.com/hc/en-au/articles/360023185414",
  "keywords": "batter|dead|power|cursor",
  "prep": "Turn the mouse off and find the battery door underneath.",
  "steps": [
    "Open the door and lift the used AA cell out.",
    "Match the new cell to the polarity marks inside the compartment. Close the door and switch on."
  ],
  "check": "Move the mouse with its receiver connected and check the pointer.",
  "part": "One fresh alkaline AA battery.",
  "tools": "Hands only.",
  "products": {
    "parts": [
      [
        "Alkaline batteries · select AA",
        "https://duracell.com/product-group/coppertop-battery"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    2
  ],
  "reason": "Confirm the replacement fits the exact model before ordering.",
  "illustration": {
    "step": 1,
    "file": "mouse-aa-battery-replacement.svg",
    "caption": "Open door → Match + and − → Test pointer"
  }
},
{
  "job": "Voice remote battery check",
  "models": ["Chromecast Voice Remote", "Google TV Streamer Voice Remote"],
  "category": "Accessories",
  "source": "Google Support",
  "url": "https://support.google.com/chromecast/answer/12934376",
  "keywords": "dead|batter|power|remote",
  "prep": "Remove the cover and check the polarity markings.",
  "steps": [
    "Remove both batteries. Insert two fresh AAA cells in the marked directions. Watch the light below the buttons.",
    "If there is no double flash, remove both for five minutes and reinsert."
  ],
  "check": "If the LED flashes but the remote cannot operate the TV, follow the pairing section of the source.",
  "part": "Two fresh 1.5 V AAA cells.",
  "tools": "Hands only.",
  "products": {
    "parts": [
      [
        "Duracell AAA alkaline batteries",
        "https://duracell.com/products/coppertop-battery-aaa"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    2
  ],
  "reason": "Confirm the replacement fits the exact model before ordering.",
  "illustration": {
    "step": 1,
    "file": "voice-remote-battery-check.svg",
    "caption": "Two fresh AAA → Match polarity → Look for 2 flashes"
  }
},
{
  "job": "Toner cartridge replacement",
  "models": ["Brother DCP-L2550DW", "Brother HL-L2350DW", "Brother HL-L2370DW", "Brother HL-L2390DW", "Brother HL-L2395DW", "Brother MFC-L2710DW", "Brother MFC-L2750DW", "Brother MFC-L2690DW", "Brother MFC-L2730DW", "Brother MFC-L2717DW"],
  "category": "Accessories",
  "source": "Brother USA",
  "url": "https://help.brother-usa.com/app/answers/detail/a_id/151651",
  "keywords": "toner|cartridge",
  "prep": "Confirm the Replace Toner message and local cartridge number. US-market units in the linked parts list take TN730. Leave the printer on.",
  "steps": [
    "Open the front cover. Withdraw the combined drum and toner assembly, then press the green lever to free the cartridge.",
    "Remove the new cartridge cover and seat the cartridge in the existing drum until locked.",
    "Slide the green cleaning tab across and back several times. Return it to its marked home position, reinstall the assembly and close the door."
  ],
  "check": "Print a test page. For a vertical stripe, verify the cleaning tab is back at its home mark.",
  "part": "One toner cartridge compatible with the printer and sales region. Reuse the drum for this job.",
  "tools": "A clean level surface for the assembly.",
  "products": {
    "parts": [
      [
        "Brother TN730 · US compatibility list",
        "https://www.brother-usa.com/p/ink-toner/TN730"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    2
  ],
  "reason": "Confirm the replacement fits the exact model before ordering.",
  "illustration": {
    "step": 1,
    "file": "toner-cartridge-replacement.svg",
    "caption": "Release cartridge → Seat until locked → Return tab home"
  }
},
{
  "job": "Control stick calibration",
  "models": ["Nintendo Joy-Con (L)", "Nintendo Joy-Con (R)", "Nintendo Switch Pro Controller", "Nintendo 64 Controller for Switch"],
  "category": "Accessories",
  "source": "Nintendo Support",
  "url": "https://www.nintendo.com/au/support/articles/how-to-calibrate-the-controllers/",
  "keywords": "drift|stick|calibrat",
  "prep": "Use the original Switch controller family and update the console first.",
  "steps": [
    "Open System Settings, then Controllers and Sensors. Select Calibrate Control Sticks.",
    "Tilt the affected stick fully in one direction until selected. Follow the onscreen test and calibration prompts."
  ],
  "check": "Release the stick. Verify its indicator centers and follows movement smoothly.",
  "illustration": {
    "step": 1,
    "file": "control-stick-calibration.svg",
    "caption": "Select stick → Tilt fully → Check center"
  }
},
{
  "job": "Controller reset and wired pairing",
  "models": ["DualSense"],
  "category": "Accessories",
  "source": "PlayStation Support",
  "url": "https://www.playstation.com/en-us/support/hardware/troubleshoot-dualsense/",
  "keywords": "connect|pair|reset|disconnect",
  "prep": "Turn off your PS5. Disconnect the controller cable.",
  "steps": [
    "Using the source photo, identify the rear reset hole. Press its button for at least five seconds with a small pin.",
    "Reconnect console power if disconnected. Connect the controller using the original USB data cable and press PS."
  ],
  "check": "Check that the controller pairs and responds in the console menu.",
  "tools": "A small pin and the original controller USB data cable.",
  "illustration": {
    "step": 1,
    "file": "controller-reset-and-wired-pairing.svg",
    "caption": "Reset 5 seconds → USB data cable → Press PS"
  }
},
{
  "job": "Controller reset and wired pairing",
  "models": ["DualShock 4"],
  "category": "Accessories",
  "source": "PlayStation Support",
  "url": "https://www.playstation.com/en-us/support/hardware/troubleshoot-dualshock-4/",
  "keywords": "connect|pair|reset|disconnect",
  "prep": "Turn off your PS4 and unplug its power cord. Disconnect the controller cable.",
  "steps": [
    "Using the source photo, identify the rear reset hole. Press its button for at least five seconds with a small pin.",
    "Reconnect console power if disconnected. Connect the controller using the original USB data cable and press PS."
  ],
  "check": "Check that the controller pairs and responds in the console menu.",
  "tools": "A small pin and the original controller USB data cable.",
  "illustration": {
    "step": 1,
    "file": "controller-reset-and-wired-pairing.svg",
    "caption": "Reset 5 seconds → USB data cable → Press PS"
  }
},
{
  "job": "Boot microSD replacement",
  "models": ["Raspberry Pi Zero", "Raspberry Pi Zero W", "Raspberry Pi Zero 2 W", "Raspberry Pi 2 Model B", "Raspberry Pi 3 Model B", "Raspberry Pi 3 Model B+", "Raspberry Pi 3 Model A+", "Raspberry Pi 4 Model B", "Raspberry Pi 5", "Raspberry Pi 400", "Raspberry Pi 500"],
  "category": "Desktops",
  "source": "Raspberry Pi Documentation",
  "url": "https://www.raspberrypi.com/documentation/computers/imager.html",
  "keywords": "card|storage|boot|sd",
  "prep": "Preserve the original card. Use a separate blank card; imaging erases the selected target. Disconnect unrelated storage before choosing it.",
  "steps": [
    "On a second computer, open Raspberry Pi Imager. Choose the exact Pi and its recommended operating system.",
    "Insert the blank card in a reader. Compare the target capacity and identity before approving the write. Let verification finish.",
    "With the Pi powered off, insert the verified card and start the Pi. Keep the original card for file recovery."
  ],
  "check": "A successful first boot confirms the new installation. Personal files and settings must be restored separately.",
  "part": "One blank microSD card with capacity sufficient for the selected OS.",
  "tools": "A second computer, microSD reader, and Raspberry Pi Imager.",
  "products": {
    "parts": [
      [
        "Raspberry Pi SD cards",
        "https://www.raspberrypi.com/products/sd-cards/"
      ]
    ],
    "tools": [
      [
        "Raspberry Pi Imager",
        "https://www.raspberrypi.com/software/"
      ]
    ]
  },
  "factors": [
    2,
    1,
    1,
    2,
    1
  ],
  "reason": "Imaging requires a reader and erases the target card.",
  "illustration": {
    "step": 1,
    "file": "boot-microsd-replacement.svg",
    "caption": "Choose Pi → Verify blank target → Write and verify"
  }
},
{
  "job": "iPhone button-sequence restart",
  "models": ["iPhone X", "iPhone XR", "iPhone XS", "iPhone XS Max", "iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max", "iPhone 12 mini", "iPhone 12", "iPhone 12 Pro", "iPhone 12 Pro Max", "iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro", "iPhone 14 Pro Max", "iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max", "iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 16e", "iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max"],
  "category": "Mobiles",
  "source": "Apple Support",
  "url": "https://support.apple.com/en-us/116940",
  "keywords": "frozen|restart|black|unresponsive|turn on",
  "prep": "Use this sequence if normal restart is unavailable.",
  "steps": [
    "Tap volume up, then volume down. Hold the side button until the Apple logo appears.",
    "If it remains blank, use a known-good compatible charger for an hour and retry."
  ],
  "check": "Confirm that the phone unlocks and responds. If it stays blank, follow the service link in the source.",
  "illustration": {
    "step": 1,
    "file": "iphone-button-sequence-restart.svg",
    "caption": "Tap up → Tap down → Hold side"
  }
},
{
  "job": "iPhone 7 two-button restart",
  "models": ["iPhone 7", "iPhone 7 Plus"],
  "category": "Mobiles",
  "source": "Apple Support",
  "url": "https://support.apple.com/en-us/116940",
  "keywords": "frozen|restart|black|unresponsive",
  "prep": "Use this when the phone is unresponsive.",
  "steps": [
    "Hold the side button and volume down together until the Apple logo appears.",
    "Release the buttons and allow startup to finish."
  ],
  "check": "Test touch and unlock. Use the manufacturer charging checks if it remains dark.",
  "illustration": {
    "step": 1,
    "file": "iphone-7-two-button-restart.svg",
    "caption": "Side + down → Hold together → Apple logo"
  }
},
{
  "job": "Home-button iPhone restart",
  "models": ["iPhone 6s", "iPhone 6s Plus", "iPhone 6", "iPhone 6 Plus", "iPhone 5s", "iPhone 5c", "iPhone 5", "iPhone SE (1st generation)"],
  "category": "Mobiles",
  "source": "Apple Support",
  "url": "https://support.apple.com/en-us/116940",
  "keywords": "frozen|restart|black|unresponsive",
  "prep": "Locate the Home button and the top or side power button.",
  "steps": [
    "Hold both Home and power until the Apple logo appears, then release.",
    "Let startup finish before testing the touchscreen."
  ],
  "check": "If charging and restarting do not restore operation, arrange service.",
  "illustration": {
    "step": 1,
    "file": "home-button-iphone-restart.svg",
    "caption": "Home + power → Hold together → Apple logo"
  }
},
{
  "job": "Framework DIY memory installation",
  "models": ["Framework Laptop 13 Ryzen 7040 DIY"],
  "category": "Laptops",
  "source": "Framework Guides",
  "url": "https://guides.frame.work/Guide/Framework+Laptop+13+(AMD+Ryzen%E2%84%A2+7040+Series)+DIY+Edition+Quick+Start+Guide/211",
  "keywords": "ram|memory|dimm",
  "prep": "For the unassembled DIY Edition with the input cover off. Disconnect power and follow the quick-start guide in order.",
  "steps": [
    "Lift the protective flap at the memory slot. For a single module use Channel 0.",
    "Grip the module by its edges, line up the notch and fully insert it at an angle. Gently push it down until both clips engage.",
    "Complete assembly using the source guide before applying power. Allow extra time for the initial memory training."
  ],
  "check": "Check that firmware or the operating system reports the installed capacity.",
  "part": "Native DDR5-5600 SO-DIMM compatible with Framework Ryzen 7040.",
  "tools": "Framework screwdriver for completing the DIY assembly.",
  "products": {
    "parts": [
      [
        "Framework DDR5-5600 modules",
        "https://frame.work/products/ddr5-5600/"
      ]
    ]
  },
  "factors": [
    1,
    1,
    2,
    1,
    1
  ],
  "reason": "The score includes static-sensitive memory handling and completing assembly.",
  "illustration": {
    "step": 2,
    "file": "memory.svg",
    "caption": "Match notch → Insert angled → Latch both sides"
  }
},
{
  "job": "Removable laptop battery swap",
  "models": ["Latitude E7440"],
  "category": "Laptops",
  "source": "Dell Owner’s Manual",
  "url": "https://www.dell.com/support/manuals/en-us/latitude-e7440-ultrabook/late7440om-v3/removing-the-battery?guid=guid-4632c31e-8b08-4200-bf7b-0f1ac440b18d",
  "keywords": "battery|pack",
  "prep": "Shut down, unplug the charger and peripherals, and close the lid. Stop if the battery is swollen or leaking.",
  "steps": [
    "With the underside facing up, slide the battery release and lift the removable pack free.",
    "Align the approved replacement in the bay and seat it until latched. Reconnect power."
  ],
  "check": "Confirm the pack sits flush and is detected and charging. If the part number is uncertain, check by service tag before ordering.",
  "part": "A Dell-approved battery matched to this service tag and original battery specification.",
  "tools": "A clean flat surface.",
  "products": {
    "parts": [
      [
        "Dell parts lookup by service tag",
        "https://www.dell.com/en-us/shop/partsforyourdell"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    1
  ],
  "reason": "Battery fit and safe handling need verification.",
  "illustration": {
    "step": 1,
    "file": "removable-laptop-battery-swap.svg",
    "caption": "Disconnect power → Release latch → Seat matching pack"
  }
},
{
  "job": "Removable laptop battery swap",
  "models": ["Latitude E7450"],
  "category": "Laptops",
  "source": "Dell Owner’s Manual",
  "url": "https://dl.dell.com/manuals/all-products/esuprt_laptop/esuprt_latitude_laptop/latitude-e7450-ultrabook_owner%27s%20manual_en-us.pdf",
  "keywords": "battery|pack",
  "prep": "Shut down, unplug the charger and peripherals, and close the lid. Stop if the battery is swollen or leaking.",
  "steps": [
    "With the underside facing up, slide the battery release and lift the removable pack free.",
    "Align the approved replacement in the bay and seat it until latched. Reconnect power."
  ],
  "check": "Confirm the pack sits flush and is detected and charging. If the part number is uncertain, check by service tag before ordering.",
  "part": "A Dell-approved battery matched to this service tag and original battery specification.",
  "tools": "A clean flat surface.",
  "products": {
    "parts": [
      [
        "Dell parts lookup by service tag",
        "https://www.dell.com/en-us/shop/partsforyourdell"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    1
  ],
  "reason": "Battery fit and safe handling need verification.",
  "illustration": {
    "step": 1,
    "file": "removable-laptop-battery-swap.svg",
    "caption": "Disconnect power → Release latch → Seat matching pack"
  }
},
{
  "job": "Fairphone rear cover swap",
  "models": ["Fairphone 3", "Fairphone 3+", "Fairphone 4"],
  "category": "Mobiles",
  "source": "Fairphone Support",
  "url": "https://support.fairphone.com/hc/en-us/articles/27601030187410",
  "keywords": "cover|rear|back",
  "prep": "Power off. If the cover has lifted by itself, check for swelling and stop if present.",
  "steps": [
    "Lay the phone face down. Start at the bottom-right notch and release the edges with a fingertip.",
    "Fit the cover listed for your generation. Press around its perimeter until it sits flush."
  ],
  "check": "Check for gaps and confirm the cover stays attached. On Fairphone 4 the cover forms part of the NFC antenna.",
  "part": "A structural back cover for the exact Fairphone generation.",
  "tools": "Hands and a clean surface.",
  "products": {
    "parts": [
      [
        "Fairphone spare parts by generation",
        "https://shop.fairphone.com/spare-parts"
      ]
    ]
  },
  "factors": [
    2,
    2,
    2,
    1,
    2
  ],
  "reason": "The part must match the phone generation.",
  "illustration": {
    "step": 1,
    "file": "cover.svg",
    "caption": "Start at notch → Release edges → Press flush"
  }
}
];

function normalizeModel(value) {
  return value.toLowerCase().replace(/\+/g,' plus ').replace(/[^a-z0-9]+/g,' ').trim();
}

function modelAliases(model) {
  const aliases=[model];
  if(model.startsWith('Galaxy '))aliases.push(model.slice(7));
  if(model.startsWith('Logitech ') || model.startsWith('Brother '))aliases.push(model.split(' ')[1]);
  if(model.startsWith('Bose QuietComfort '))aliases.push(model.replace('Bose QuietComfort ','QC'));
  return [...new Set(aliases.map(normalizeModel))];
}

const originalGuides = guides.slice();
const procedureCount = new Set(procedures.map(group=>group.job)).size + originalGuides.length;
for(const group of procedures) {
  const symptom = new RegExp(group.keywords,'i');
  for(const device of group.models) {
    guides.push({
      ...group, device, symptom, aliases:modelAliases(device),
      part:group.part || 'No replacement part is needed for this check.',
      tools:group.tools || 'Use the controls already on the device.',
      factors:group.factors || [2,2,2,2,2],
      reason:group.reason || 'This estimate covers the external check. It does not predict the difficulty of a later hardware repair.',
      query:device+' — '+group.job
    });
  }
}

function matchingGuides(q) {
  const text=' '+normalizeModel(q)+' ';
  let longest=0;
  let best=[];
  for(const g of guides) {
    if(!g.aliases)continue;
    for(const alias of g.aliases) {
      const start=text.indexOf(' '+alias+' ');
      if(start<0 || alias.length<longest)continue;
      const after=text.slice(start+alias.length+2);
      if(/^(?:pro|ultra|lite|plus|max|xl|fe|mini|edge|studio|fold|[0-9]+)(?: |$)/.test(after))continue;
      if(alias.length>longest){best=[];longest=alias.length;}
      if(!best.includes(g))best.push(g);
    }
  }
  const legacy=originalGuides.filter(g=>g.model.test(q));
  // An exact hardware identifier takes precedence for the Tab A9 storage job.
  if(legacy.some(g=>g.device.includes('SM-X110') && g.symptom.test(q)))return legacy;
  return best.length ? best : legacy;
}
