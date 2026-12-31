ADELGACODE ELECTRONIQUES - HOW TO RUN AND UPDATE YOUR SHOP
===========================================================

FILES
  index.html   The page. You do not need to edit this.
  products.js  Your WhatsApp number, currency and ALL products and prices.
  images/      Your product photos.

PUT IT ONLINE (free, 2 minutes)
  1. Go to https://app.netlify.com/drop
  2. Drag this whole folder onto the page. You get a link to share.
  3. To update later, drag the folder onto the same site again.

CHANGE A PRICE
  Open products.js in Notepad. Find the product, change the number after "price:", save.
  Upload the folder again (step 3 above).

ADD A NEW PRODUCT
  1. Copy the photo into the images folder (for example images/new-charger.jpg).
  2. In products.js, copy one product block ({ ... }), paste it at the end of the list,
     and change the name, category, price, description, features and image.
     Keep a comma between blocks, but none after the last one.
  3. Save and upload the folder again.

REMOVE A PRODUCT
  Delete its block in products.js. To mark it sold out instead, add:  soldOut: true,

OPTIONAL: UPDATE FROM A GOOGLE SHEET (no code editing at all)
  1. In Google Sheets, make a sheet with these headings in row 1:
       name | category | price | description | features | image | soldout
     features: separate with | (example: 120W | USB-C cable | UK plug)
     image: a full photo link (starts with https://) or a file like images/charger.jpg
     soldout: type yes to mark sold out, leave empty otherwise.
  2. File > Share > Publish to web > choose your sheet and "Comma-separated values (.csv)" > Publish.
  3. Copy the link and paste it into products.js:  sheetUrl: "https://....."
  4. Upload the folder once. After that, change the sheet and the website updates itself.
  If the sheet cannot load, the site shows the products from products.js instead.
