import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI('AIzaSyDc4ip0WX6o8zEyu2pidmMlvQPYV-t8eWA');

export async function POST(req) {
  try {
    const { companyName } = await req.json();
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
    """
    Dear Madam/Sir,

    I hope this email finds you in good health.

    I am reaching out to propose a collaboration between <Company Name> and AIMS-DTU (Artificial Intelligence & Machine Learning Society, Delhi Technological University) for the second edition of the biggest student-led AI hackathon of North India, brAInwave 2025.
    What is brAInwave?	
    brAInwave, a 30-hour AI hackathon organized by AIMS DTU, offers a platform for participants and organizers to critically analyze and tackle real-world problems. This hackathon provides a unique opportunity to directly interact with young, versatile, out-of-the-box thinkers.

    brAInwave 2024, in collaboration with Dubai-based AI startup On-Demand, drew over 2,500 young minds and 600 teams nationwide. Participants brainstormed and built AI solutions across diverse fields like Medicine, Finance, Education, and Defense. We awarded over ₹10 lakh in prizes and received outstanding feedback, earning a 4-star rating, the highest for a student-led AI hackathon in India.

    Event Details:											
    Venue: Delhi Technological University Main Campus						
    Date: 30th October 2025

    <Company Name> X AIMS-DTU:
        1. Co-Develop Specialised Challenges : We can design specialized challenges that align with your products or services. These include separate hackathon tracks relating to your domain or building solutions using your products or services.
        2. Talent Acquisition: Through this **hackathon** you will get access to top-tier interns or employees that can have a great impact on your company.
        3. Brand Promotion: We ensure **maximum brand visibility** by leveraging social media, campus banners, stands, and more to amplify your reach and influence among the **extensive student community** of DTU and other major Delhi and Delhi NCR colleges.


    We remain **open to curating deliverables** tailored to your specific requests and needs, ensuring a partnership that is truly beneficial.

    About AIMS-DTU

    AIMS‑DTU has a proven track record of executing large-scale events including *VisionX AI Hackathon [link], Synaptix (with Aditya Birla Capital) [link](https://unstop.com/hackathons/visionx-ai-hackathon-invictus-2025-technical-council-dtu-1384759)** and **StreetMath (with Matiks)*.

    With a strong focus on peer-to-peer learning, AIMS-DTU ensures that <Company Name> connects with one of India’s most talented student networks. Our proven successes, robust partnerships, and deep-rooted culture of innovation bring exceptional value to any collaboration.

    Kindly find attached the collaboration brochure for your reference.

    **Warm regards**,
    Pihu Agrawal
    Co-Head, AIMS-DTU
    Delhi Technological University (Formerly DCE)
    +91 8700000077
    """



	





    This is a professional outreach email to <company name>.
    You dont have to change any format of the mail except <company name>.
    Replace <company name> with "${companyName}".
    There should be no other changes to the email content or formatting.
    The Links should remain unchanged and we have added links in the format [link text](url) which should appear as [link text] in the final doc and it shoul be clickable as well.
    
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return NextResponse.json({ emailText: text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Error generating email" }, { status: 500 });
  }
}
