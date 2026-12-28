# GLAMORA Rental Invoice Generator

Create jewellery rental invoices, preview them as you type, and download a single-page A4 PDF. The app runs offline in your browser. All HTML, CSS, JavaScript, and the GLAMORA invoice template are bundled in `index.html`.

## Getting started

1. Extract `GLAMORA_Invoice_v2.zip` or clone this repository.
2. Open `index.html` in Google Chrome.
3. Check that today’s date appears in the invoice date field and the invoice preview loads. On smaller screens, scroll below the form to see it.

No installation, development server, database, or internet connection is required.

## Create an invoice

1. Enter the invoice number without the `GLM-` prefix. For example, enter `0034` to create `GLM-0034`.
2. Confirm the invoice date and enter the customer’s name and contact number. The invoice number, invoice date, and customer name are required.
3. Enter the jewellery set, additional items, and event, collection, and return dates. Enter the rental duration manually, such as `3 days`.
4. Enter the rental fee, refundable deposit, delivery fee, and amount paid in Sri Lankan rupees. Select **Cash** or **Bank Transfer**.
5. Review the preview and click **Download PDF**. For the example above, the browser saves `GLM-0034.pdf`.
6. After saving the PDF, click **Reset** and confirm to start a new invoice.

## Payment example

The total includes the refundable deposit. The balance is the total minus the amount already paid.

| Item | Amount (Rs.) |
| --- | ---: |
| Rental fee | 3,500.00 |
| Refundable deposit | 1,000.00 |
| Delivery fee | 250.00 |
| **Total payable** | **4,750.00** |
| Amount paid | 1,500.00 |
| **Balance due** | **3,250.00** |

With these amounts, the status is **Pending**. Change the amount paid to Rs. 4,750.00 and the balance becomes zero, with the status **Paid**.

The form blocks negative amounts, payments above the total, and return dates earlier than the collection date.

## Privacy and limitations

- Invoice details are processed locally. The app does not upload customer information or keep an invoice history. Download each invoice before closing or resetting the form.
- Invoice numbers are entered manually. Keep a record of issued numbers to avoid duplicates.
- The PDF contains an image of the invoice. Its text cannot be selected directly. To make a correction, edit the form and download a new PDF.

## Troubleshooting

If the form stops at **Additional items** or the preview is blank, extract a fresh copy of the v2 ZIP and open the extracted `index.html` directly in Chrome. Check that the browser tab reads **GLAMORA | Invoice v2**.

If the PDF does not download, check the required fields, payment amounts, and rental dates. Then check Chrome’s Downloads list.

## Implementation

HTML provides the form and validation rules. CSS adapts the layout to the screen size. Vanilla JavaScript calculates amounts in cents, draws invoice details over the embedded template using the Canvas API, and creates the PDF with a browser Blob. No third-party libraries are used.
