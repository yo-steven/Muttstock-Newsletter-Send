// Example with Nodemailer
const nodemailer = require("nodemailer");

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Puppystock 2025 - Edmonton's Premier Dog Event</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            background-color: #f8f9fa;
            color: #212529;
            min-height: 100vh;
        }

        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
            body {
                background-color: #1a1a1a !important;
                color: #ffffff !important;
            }
            .container {
                background-color: #2d2d2d !important;
            }
            .stats-section, .prize-section {
                background-color: #404040 !important;
            }
            .stat-item, .unsubscribe-footer {
                background-color: #3a3a3a !important;
                color: #ffffff !important;
            }
            .company-info {
                color: #cccccc !important;
            }
        }

        .container {
            max-width: 650px;
            margin: 0 auto;
            background: #ffffff;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .header {
            background: linear-gradient(135deg, #4a90e2 0%, #7b68ee 100%);
            padding: 30px 20px;
            text-align: center;
            color: #ffffff;
        }

        .header h1 {
            color: #ffffff;
            font-size: 2.2em;
            margin-bottom: 10px;
            font-weight: bold;
        }

        .countdown {
            background: rgba(255,255,255,0.2);
            padding: 12px 20px;
            border-radius: 25px;
            display: inline-block;
            font-size: 1.1em;
            font-weight: bold;
            color: #ffffff;
            margin-top: 10px;
        }

        .content {
            padding: 30px 25px;
            background-color: #ffffff;
        }

        .event-intro {
            background: #e3f2fd;
            color: #1565c0;
            padding: 20px;
            text-align: center;
            margin-bottom: 30px;
            border-radius: 8px;
            border-left: 4px solid #2196f3;
        }

        .event-intro h2 {
            color: #1565c0;
            margin-bottom: 10px;
        }

        .opportunity-grid {
            display: table;
            width: 100%;
            margin: 25px 0;
        }

        .opportunity-card {
            display: table-cell;
            width: 33.33%;
            padding: 20px 15px;
            text-align: center;
            vertical-align: top;
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            color: #495057;
        }

        .opportunity-card:first-child {
            border-radius: 8px 0 0 8px;
        }

        .opportunity-card:last-child {
            border-radius: 0 8px 8px 0;
        }

        .card-icon {
            font-size: 2.5em;
            margin-bottom: 12px;
            display: block;
        }

        .card-title {
            font-size: 1.2em;
            font-weight: bold;
            margin-bottom: 8px;
            color: #343a40;
        }

        .card-desc {
            margin-bottom: 15px;
            font-size: 0.9em;
            line-height: 1.4;
        }

        .cta-button {
            background: #007bff;
            color: #ffffff !important;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            font-weight: bold;
            text-decoration: none;
            display: inline-block;
            font-size: 0.85em;
        }

        .cta-button:hover {
            background: #0056b3;
        }

        .stats-section {
            background: #f1f8ff;
            padding: 25px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
            border: 1px solid #b3d9ff;
        }

        .stats-section h2 {
            color: #0066cc;
            margin-bottom: 15px;
        }

        .stats-grid {
            display: table;
            width: 100%;
            margin-top: 15px;
        }

        .stat-item {
            display: table-cell;
            width: 25%;
            background: #ffffff;
            padding: 15px 10px;
            border-radius: 6px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            text-align: center;
            vertical-align: top;
        }

        .stat-item + .stat-item {
            border-left: 10px solid transparent;
        }

        .stat-number {
            font-size: 1.8em;
            font-weight: bold;
            color: #dc3545;
            display: block;
        }

        .stat-label {
            font-size: 0.85em;
            color: #6c757d;
            margin-top: 5px;
        }

        .prize-section {
            background: #f0fdf4;
            padding: 25px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
            border: 1px solid #bbf7d0;
        }

        .prize-section h2 {
            color: #059669;
            margin-bottom: 15px;
        }

        .prize-value {
            font-size: 2.2em;
            font-weight: bold;
            color: #dc2626;
            margin: 10px 0;
        }

        .prize-list {
            text-align: left;
            max-width: 400px;
            margin: 15px auto;
            color: #374151;
        }

        .social-buttons {
            margin: 20px 0;
            text-align: center;
        }

        .social-btn {
            display: inline-block;
            padding: 8px 16px;
            margin: 5px;
            border-radius: 4px;
            text-decoration: none;
            font-weight: bold;
            color: #ffffff !important;
        }

        .facebook { background: #1877f2; }
        .instagram { background: #e4405f; }
        .share { background: #25d366; }

        .final-cta {
            background: linear-gradient(135deg, #ff6b6b, #feca57);
            padding: 30px;
            text-align: center;
            margin: 30px -25px -30px -25px;
            color: #ffffff;
        }

        .mega-button {
            background: #ffffff;
            color: #333333 !important;
            padding: 12px 24px;
            font-size: 1em;
            font-weight: bold;
            border: none;
            border-radius: 4px;
            text-decoration: none;
            display: inline-block;
            margin: 8px;
        }

        .urgency-text {
            font-size: 1.1em;
            margin-bottom: 20px;
            color: #ffffff;
        }

        /* Mobile responsiveness */
        @media (max-width: 600px) {
            .header h1 { font-size: 1.8em; }
            .opportunity-grid { display: block; }
            .opportunity-card { 
                display: block; 
                width: 100%; 
                margin-bottom: 10px;
                border-radius: 8px !important;
            }
            .stats-grid { display: block; }
            .stat-item { 
                display: block; 
                width: 100%; 
                margin-bottom: 10px;
                border-left: none !important;
            }
            .social-btn { display: block; margin: 5px auto; width: 200px; }
            .content { padding: 20px 15px; }
            .mega-button { display: block; margin: 8px auto; width: 80%; }
        }

        /* Unsubscribe footer styles */
        .unsubscribe-footer {
            background: #f8f9fa;
            border-top: 1px solid #dee2e6;
            padding: 25px 20px;
            text-align: center;
            color: #6c757d;
            font-size: 0.85em;
            line-height: 1.5;
        }

        .unsubscribe-content p {
            margin: 6px 0;
        }

        .unsubscribe-link {
            color: #007bff;
            text-decoration: none;
        }

        .unsubscribe-link:hover {
            color: #0056b3;
            text-decoration: underline;
        }

        .company-info {
            margin-top: 12px;
            font-size: 0.8em;
            color: #868e96;
        }

    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🐕 Puppystock 2025 🐕</h1>
            <div class="countdown">Only 5 Weeks Left to Join!</div>
        </div>

        <div class="content">
            <div class="event-intro">
                <h2>Join Edmonton's Biggest Dog Celebration</h2>
                <p>Be part of an amazing community event celebrating our four-legged friends. Limited spots available for vendors, sponsors, and volunteers!</p>
            </div>

            <div class="stats-section">
                <h2>Event Impact</h2>
                <p>Why this is an opportunity you don't want to miss:</p>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-number">1000+</span>
                        <div class="stat-label">Expected Attendees</div>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">250</span>
                        <div class="stat-label">Vendor Spots</div>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">100+</span>
                        <div class="stat-label">Dog Families</div>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">Local</span>
                        <div class="stat-label">Community Focus</div>
                    </div>
                </div>
            </div>

            <div class="opportunity-grid">
                <div class="opportunity-card">
                    <div class="card-icon">🏪</div>
                    <div class="card-title">Vendors Welcome</div>
                    <div class="card-desc">Premium spots available! Connect with passionate pet parents. Food, services, and products.</div>
                    <a href="https://muttstock.com/vendor-contract/" class="cta-button">Apply Now</a>
                </div>

                <div class="opportunity-card">
                    <div class="card-icon">🤝</div>
                    <div class="card-title">Sponsorship</div>
                    <div class="card-desc">Brand exposure opportunities. Title and supporting sponsor packages available.</div>
                    <a href="https://muttstock.com/" class="cta-button">Learn More</a>
                </div>

                <div class="opportunity-card">
                    <div class="card-icon">🙋‍♀️</div>
                    <div class="card-title">Volunteers</div>
                    <div class="card-desc">Help make the event amazing! Free meals and great experience included.</div>
                    <a href="https://docs.google.com/forms/d/1akwYi_DBmGaissIZXPYBoVxfQYposq9XDnXRnx1WJFw/viewform" class="cta-button">Join Team</a>
                </div>
            </div>

            <div class="prize-section">
                <h2>Share and Win Prize Package</h2>
                <div class="prize-value">$100+ Value</div>
                <p><strong>Contest Details:</strong></p>
                <ul class="prize-list">
                    <li>Pet store gift card</li>
                    <li>Professional pet photo session</li>
                    <li>VIP event experience</li>
                    <li>Exclusive merchandise</li>
                </ul>

                <div class="social-buttons">
                    <a href="https://www.facebook.com/events/1002182618037167/" class="social-btn facebook">Share on Facebook</a>
                    <a href="https://muttstock.com/" class="social-btn instagram">Follow on Instagram</a>
                    <a href="https://www.facebook.com/events/1002182618037167/" class="social-btn share">Tell Friends</a>
                </div>
                <p><small>Tag us in your posts for contest entries!</small></p>
            </div>
        </div>

        <div class="final-cta">
            <div class="urgency-text">
                Don't miss out! Only 5 weeks left to secure your place in Edmonton's premier dog event.
            </div>
            <a href="https://muttstock.com/vendor-contract/" class="mega-button">Become a Vendor</a>
            <a href="https://www.facebook.com/events/1002182618037167/" class="mega-button">Join the Event</a>
            <a href="https://muttstock.com/" class="mega-button">Learn More</a>
            <p style="margin-top: 15px; font-size: 0.9em;">
                Be part of Puppystock 2025 - where the community celebrates our beloved pets! 🐾
            </p>
        </div>
    </div>

    <div class="unsubscribe-footer">
        <div class="unsubscribe-content">
                            <p>You're receiving this because you signed up for Muttstock updates</p>
            <p>
                <a href="https://muttstock.com/contact" class="unsubscribe-link">Unsubscribe</a> | 
                <a href="https://muttstock.com/" class="unsubscribe-link">Visit Website</a>
            </p>
            <p class="company-info">
                Puppystock Event Organization<br>
                Edmonton, Alberta, Canada<br>
                <a href="mailto:muttstock@gmail.com" class="unsubscribe-link">newsletter.muttstock@gmail.com</a>
            </p>
        </div>
    </div>
</body>
</html>`;

// All email addresses
const emailList = [
    "keriproskow13@gmail.com",
    "gemini_jodie@hotmail.com",
    "Ljones1503@icloud.com",
    "cameron@clsb.ca",
    "davidfrankeveritt@gmail.com",
    "ckolenos@ualberta.ca",
    "clarkea36@gmail.com",
    "joanne@lmklausner.com",
    "kelly.l.donald@gmail.com",
    "sylviap.maria@gmail.com",
    "mwfredin@gmail.com",
    "kassburkholder@gmail.com",
    "karleeyakemchuk@hotmail.com",
    "hafiz_karim@hotmail.com",
    "heidischreiner1@gmail.com",
    "mohaus2014@gmail.com",
    "christinemarlowe@gmail.com",
    "jamie.n.chase@gmail.com",
    "Carleigh_bedard@hotmail.com",
    "heardneil@gmail.com",
    "swicabee@gmail.com",
    "hrwhyte@ualberta.ca",
    "punky.hermanson@gmail.com",
    "denasimonsmeier@gmail.com",
    "Kristy.hardy13@hotmail.com",
    "breannenicholson1@gmail.com",
    "alysha.hirjee@gmail.com",
    "mcdougall.janelle@gmail.com",
    "lerner.erin@gmail.com",
    "rdhsimm@gmail.com",
    "emily.mcmurrer@gmail.com",
    "tannerjodi@icloud.com",
    "Britt.zilinski@gmail.com",
    "kimberlyLT969@gmail.com",
    "mzuk@ualberta.ca",
    "farrisa453@gmail.com",
    "elenakng@hotmail.com",
    "berylhuangjingyi@gmail.com",
    "joanbirkssmith@gmail.com",
    "andyhoang87@gmail.com",
    "konneken@gsacrd.ab.ca",
    "jhamilton@allstate.ca",
    "bouchardmeaghan@gmail.com",
    "jenna_m_cole@hotmail.com",
    "ronedith@live.com",
    "blondie_k2000@yahoo.com",
    "hcgardiner@icloud.com",
    "Austin_jyoung@outlook.com",
    "gravesgc68@gmail.com",
    "jolee@ualberta.ca",
    "schwendi@telus.net",
    "lyndamacneil@hotmail.com",
    "tobagal45@gmail.com",
    "makenalucki@gmail.com",
    "Chantelestumpf@gmail.com",
    "chris.m.kinsella@gmail.com",
    "bcamason@mac.com",
    "ehcurran@telus.net",
    "nhillerca@gmail.com",
    "mike@mikeshouses.ca",
    "bopactivity@gmail.com",
    "fox.melissa@hotmail.com",
    "Swinimeralicia@gmail.com",
    "thielmk@gmail.com",
    "jennad1234@hotmail.com",
    "owejas@gmail.com",
    "dcapulong@simmax.com",
    "krystynmaskell@gmail.com",
    "candle_23@hotmail.com",
    "leslie.smanderson@gmail.com",
    "joshuahampel@hotmail.com",
    "jaime1330@msn.com",
    "lkrull@hotmail.com",
    "smellymelly78@icloud.com",
    "ashleyhartt@shaw.ca",
    "colin@middleton-ca.com",
    "melinda.proznick@hotmail.com",
    "April.marghella@outlook.com",
    "Lloyd-baron@hotmail.com",
    "blackkelsey92@gmail.com",
];

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "newsletter.muttstock@gmail.com",
        pass: process.env.emailPassword, // The 16-character app password
    },
});

// Function to send emails with delay (to avoid rate limits)
async function sendBulkEmails() {
    console.log(
        `🚀 Starting bulk email send to ${emailList.length} recipients...`,
    );

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < emailList.length; i++) {
        const email = emailList[i];

        const mailOptions = {
            from: "newsletter.muttstock@gmail.com",
            to: email,
            subject: "🐕 PUPPYSTOCK IN 3 WEEKS - JOIN THE PACK!",
            html: htmlContent,
        };

        try {
            const info = await transporter.sendMail(mailOptions);
            successCount++;
            console.log(`✅ ${i + 1}/${emailList.length} - Sent to: ${email}`);

            // Wait 2 seconds between emails (Gmail rate limiting)
            if (i < emailList.length - 1) {
                await new Promise((resolve) => setTimeout(resolve, 2000));
            }
        } catch (error) {
            errorCount++;
            console.log(
                `❌ ${i + 1}/${emailList.length} - Failed to send to: ${email}`,
            );
            console.log(`   Error: ${error.message}`);
        }
    }

    console.log("\n📊 BULK EMAIL SUMMARY:");
    console.log(`✅ Successful sends: ${successCount}`);
    console.log(`❌ Failed sends: ${errorCount}`);
    console.log(`📧 Total emails: ${emailList.length}`);
}

// MAKE SURE THE SERVICE IS NOT INTERRUPTED BY USING AMAZON 
https://claude.ai/chat/ce316ef7-4ba0-4e07-9d1c-4d1ccc7ea907



// Start the bulk send
// sendBulkEmails().catch(console.error);
