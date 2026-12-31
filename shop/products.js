/* =====================================================
   ADELGACODE ELECTRONIQUES - SHOP SETTINGS AND PRODUCTS
   Open this file in Notepad (or any text editor) to edit.
   ===================================================== */

var SHOP = {
  name: "Adelgacode Electroniques",
  whatsapp: "233542837024",      // country code + number, no + or spaces
  currency: "GH\u20B5",            // shown before every price
  sheetUrl: ""                   // optional: Google Sheet CSV link (see README.txt)
};

/* HOW TO ADD A PRODUCT
   1. Put the photo in the "images" folder.
   2. Copy one product block below, paste it at the end of the list
      (put a comma after the block before it) and change the words.
   Set price to 0 to show "Ask for price". Add soldOut: true to mark it sold out. */

var PRODUCTS = [
  {
    name: "SONSMMG 120W Super PD Fast Charger",
    category: "Chargers",
    price: 55,
    description: "120W fast charger with a UK 3-pin plug. USB-C to USB-C cable included.",
    features: ["120W super fast PD charging", "USB-C cable included", "UK 3-pin plug"],
    image: "images/sonsmmg-120w-charger.jpg"
  },
  {
    name: "E-Power 120W Super Fast Charger (EP-P30)",
    category: "Chargers",
    price: 55,
    description: "Charges two devices at once through its USB-C and USB-A ports.",
    features: ["120W PD power max", "USB-C and USB-A ports", "UK 3-pin plug, micro-USB cable"],
    image: "images/epower-120w-charger.jpg"
  },
  {
    name: "USB-C 60W Charge Cable, 1 m",
    category: "Cables",
    price: 30,
    description: "White 1 m fast-charging cable, packaged for the iPhone 16 Pro Max.",
    features: ["60W fast charging", "1 metre length", "USB-C to Lightning"],
    image: "images/usbc-60w-cable.jpg"
  },
  {
    name: "Bagule 20000mAh Power Bank (BL-775)",
    category: "Power banks",
    price: 170,
    description: "20000mAh power bank with its own charging cables built in.",
    features: ["20000mAh capacity", "Built-in Type-C, Lightning and Micro cables", "Black and white"],
    image: "images/bagule-20000mah.jpg"
  },
  {
    name: "Bagule X93 All-in-One Power Bank, 30000mAh",
    category: "Power banks",
    price: 200,
    description: "30000mAh, our largest power bank. A digital display shows the charge left.",
    features: ["30000mAh capacity", "Digital charge display", "2.1A max output, built-in cables"],
    image: "images/bagule-x93-30000mah.jpg"
  },
  {
    name: "Fsudz Magnetic Wireless Power Bank, 10000mAh",
    category: "Power banks",
    price: 120,
    description: "Slim power bank that attaches magnetically to compatible phones and charges them wirelessly.",
    features: ["10000mAh, model PB-WL06", "Magnetic wireless charging", "Pocket-sized"],
    image: "images/fsudz-magnetic-powerbank.jpg"
  },
  {
    name: "Oraimo I12 Pure Bass Wireless Headphones",
    category: "Headphones and earphones",
    price: 65,
    description: "Over-ear Bluetooth headphones with strong bass. USB charging cable included.",
    features: ["Bluetooth wireless", "Pure bass sound", "Over-ear cushioned design"],
    image: "images/oraimo-i12-headphones.jpg"
  },
  {
    name: "Oraimo NE-014 Wireless Neck Headset",
    category: "Headphones and earphones",
    price: 60,
    description: "Bluetooth neckband with magnetic earbuds and a TF card slot for music.",
    features: ["Bluetooth with HD microphone", "TF card slot", "Magnetic earbuds"],
    image: "images/oraimo-ne014-neck-headset.jpg"
  },
  {
    name: "JBL NE-013 Wireless Neck Headset",
    category: "Headphones and earphones",
    price: 60,
    description: "Bluetooth neckband with a microphone for calls and a TF card slot.",
    features: ["Bluetooth with HD microphone", "TF card slot", "Magnetic earbuds"],
    image: "images/jbl-ne013-neck-headset.jpg"
  },
  {
    name: "Fsudz Stereo Earphone, Type-C",
    category: "Headphones and earphones",
    price: 30,
    description: "Wired Type-C earphones with microphone and volume control.",
    features: ["Type-C connector", "In-line mic and controls", "Stereo sound"],
    image: "images/fsudz-typec-earphone.jpg"
  },
  {
    name: "AKG Earphones for Galaxy S22+ 5G",
    category: "Headphones and earphones",
    price: 25,
    description: "Black wired earphones tuned by AKG, with a microphone. Packaged for the Galaxy S22+ 5G.",
    features: ["AKG tuned sound", "In-line mic", "Black, in-ear fit"],
    image: "images/akg-earphones-s22.jpg"
  }
];
