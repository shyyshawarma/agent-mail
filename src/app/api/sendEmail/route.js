
// import { NextResponse } from "next/server";
// import nodemailer from "nodemailer";
// import { marked } from "marked";

// export async function POST(req) {
//   try {
//     const { companyEmail, emailText } = await req.json();

//     // Convert Markdown-style text to HTML
//     const htmlText = marked(emailText);

//     let transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: "abhinavrajput179@gmail.com",
//         pass: "",
//       },
//     });

//     await transporter.sendMail({
//       from: "",
//       to: companyEmail,
//       subject: "Outreach Email",
//       html: htmlText, // Use HTML instead of text
//     });

//     return NextResponse.json({ message: "Email sent" });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
//   }
// }
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { marked } from "marked";

export async function POST(req) {
  try {
    const { companyEmail, emailText } = await req.json();

    // Convert Markdown-style text to HTML
    let htmlText = marked(emailText);

    // Preserve line breaks
    htmlText = htmlText.replace(/\n/g, "<br>");

    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "abhinavrajput179@gmail.com",
        pass: "ejvk vjux rrgk jflg",
      },
    });

    await transporter.sendMail({
      from: "abhinavrajput179@gmail.com",
      to: companyEmail,
      subject: "Outreach Email",
      text: emailText, // plain text fallback
      html: htmlText,  // formatted HTML with bold, links, and line breaks
    });

    return NextResponse.json({ message: "Email sent" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
