/* Bilingual EN / Hindi switcher for cashreekantsharma.com (no cookies, no trackers).
   Default language is English. Clicking the header toggle switches site navigation,
   footer, and full content of Home, About, Services and Contact between English and Hindi. */
(function () {
  "use strict";

  var KEY = "ssa_lang";

  // Exact trimmed text-to-Hindi map (covers header, footer, Home, About, Services, Contact)
  var HI = {
    // Header & Navigation
    "Home": "होम",
    "About": "हमारे बारे में",
    "Services": "सेवाएं",
    "Articles": "लेख",
    "Schemes": "योजनाएं",
    "Contact": "संपर्क",
    "Menu": "मेनू",
    "Chartered Accountants": "चार्टर्ड अकाउंटेंट्स",
    "Ranchi and Khunti, Jharkhand": "रांची और खूंटी, झारखंड",

    // Footer
    "ICAI Firm Registration No. 020073C": "ICAI फर्म पंजीकरण संख्या 020073C",
    "Established 13 January 2015": "स्थापना: 13 जनवरी 2015",
    "Principal office": "प्रमुख कार्यालय",
    "Branch office": "शाखा कार्यालय",
    "Plot 123, Road No. 1, Basant Vihar Colony": "प्लॉट 123, रोड नंबर 1, बसंत विहार कॉलोनी",
    "Near Sahjanand Chowk, Harmu Housing Colony": "सहजानंद चौक के पास, हरमू हाउसिंग कॉलोनी",
    "Ranchi, Jharkhand 834002": "रांची, झारखंड 834002",
    "First Floor, Gaya Munda Complex": "प्रथम तल, गया मुंडा कॉम्प्लेक्स",
    "Khunti, Jharkhand 835210": "खूंटी, झारखंड 835210",
    "Monday to Saturday, 10:30 AM to 7:30 PM": "सोमवार से शनिवार, सुबह 10:30 से शाम 7:30 बजे",
    "Pages": "पृष्ठ",
    "Jharkhand updates": "झारखंड अपडेट्स",
    "Videos": "वीडियो",
    "Khunti office": "खूंटी कार्यालय",
    "Disclaimer": "अस्वीकरण (Disclaimer)",
    "Privacy policy": "गोपनीयता नीति",
    "WhatsApp channel": "व्हाट्सएप चैनल",

    // Homepage Hero & Fact Bar
    "Tax disputes, subsidy claims, audits and accounts": "टैक्स विवाद, सब्सिडी क्लेम, ऑडिट और लेखा कार्य",
    "A partnership firm of Chartered Accountants in Ranchi and Khunti, Jharkhand, working for businesses in India and for overseas accounting and CPA firms.": "रांची और खूंटी, झारखंड स्थित चार्टर्ड अकाउंटेंट्स की एक साझेदारी फर्म, जो भारत के व्यवसायों तथा विदेशी अकाउंटिंग एवं CPA फर्मों के लिए कार्य करती है।",
    "For businesses in India": "भारत के व्यवसायों के लिए",
    "GST and income tax disputes, Jharkhand subsidy, audit and valuation": "GST व आयकर विवाद, झारखंड सब्सिडी, ऑडिट और मूल्यांकन (Valuation)",
    "8 practice areas, from GST appeals to export advice": "GST अपील से निर्यात सलाह तक 8 कार्य क्षेत्र",
    "For overseas accounting and CPA firms": "विदेशी अकाउंटिंग और CPA फर्मों के लिए",
    "Outsourced accounting, reviewed by your firm": "आउटसोर्स्ड अकाउंटिंग — आपकी फर्म की समीक्षा के अंतर्गत",
    "Bookkeeping, reconciliations, month-end schedules, UAE VAT workings": "बुककीपिंग, रिकंसिलिएशन, माह-अंत शेड्यूल और UAE VAT वर्किंग्स",
    "ICAI firm reg. no.": "ICAI फर्म रजि. नं.",
    "Established": "स्थापना",
    "13 January 2015": "13 जनवरी 2015",
    "Partners": "साझेदार (पार्टनर्स)",
    "4, all Chartered Accountants": "4, सभी चार्टर्ड अकाउंटेंट्स",
    "Offices": "कार्यालय",
    "Ranchi and Khunti": "रांची और खूंटी",
    "Hours": "कार्यालय समय",
    "Mon–Sat, 10:30 to 7:30": "सोम–शनि, 10:30 से 7:30",

    // Homepage Practice Areas
    "The firm gives these services within the rules of the Institute of Chartered Accountants of India and the law.": "फर्म ये सेवाएं भारतीय चार्टर्ड अकाउंटेंट्स संस्थान (ICAI) के नियमों और कानून के दायरे में प्रदान करती है।",
    "GST Notices and Appeals": "GST नोटिस और अपील",
    "Replies to notices such as ASMT-10, DRC-01A and DRC-01, first appeals, the GST Appellate Tribunal, refunds, department audits, and search and seizure.": "ASMT-10, DRC-01A और DRC-01 जैसे नोटिसों के जवाब, प्रथम अपील, GST अपीलीय ट्रिब्यूनल (GSTAT), रिफंड, विभागीय ऑडिट तथा सर्च एवं सीज़र मामलों में कार्य।",
    "Income Tax Assessments and Appeals": "आयकर निर्धारण (Assessment) और अपील",
    "Scrutiny and faceless assessments, appeals before the Commissioner (Appeals) and the ITAT, search cases and stay of demand.": "स्क्रूटनी व फेसलेस असेसमेंट, कमिश्नर (अपील्स) तथा ITAT के समक्ष अपील, सर्च मामले और डिमांड पर स्थगन (Stay of Demand)।",
    "Jharkhand Industrial Subsidy": "झारखंड औद्योगिक सब्सिडी",
    "Work under the Jharkhand industrial and MSME policies, inside the scope of a Chartered Accountant.": "झारखंड की औद्योगिक एवं MSME नीतियों के अंतर्गत एक चार्टर्ड अकाउंटेंट के कार्यक्षेत्र में आने वाले सभी दस्तावेज़ और सत्यापन कार्य।",
    "GST, Income Tax and Company Law Compliance": "GST, आयकर और कंपनी कानून अनुपालन",
    "GST returns with GSTR-9 and GSTR-9C, GST audit, income tax returns and tax audit, TDS, accounts and company law filings.": "GSTR-9 व GSTR-9C सहित GST रिटर्न, GST ऑडिट, आयकर रिटर्न व टैक्स ऑडिट, TDS, लेखा पुस्तकें तथा कंपनी कानून (MCA/ROC) फाइलिंग।",
    "Audit and Assurance": "ऑडिट और एश्योरेंस",
    "Statutory, bank branch, concurrent, stock, internal, forensic and information systems audit.": "वैधानिक (Statutory), बैंक शाखा, कॉन्करेंट, स्टॉक, आंतरिक, फोरेंसिक (FAFD) और सूचना प्रणाली (DISA) ऑडिट।",
    "Valuation": "मूल्यांकन (Valuation)",
    "Valuation of securities and financial assets by an IBBI Registered Valuer.": "IBBI पंजीकृत मूल्यांकनकर्ता (Registered Valuer) द्वारा प्रतिभूतियों और वित्तीय संपत्तियों का मूल्यांकन।",
    "Bank Finance and Consultancy": "बैंक वित्त और परामर्श",
    "Project reports, CMA data and projected financial statements for a loan proposal, and management consultancy.": "बैंक ऋण प्रस्ताव के लिए प्रोजेक्ट रिपोर्ट, CMA डेटा, अनुमानित वित्तीय विवरण और प्रबंधन परामर्श।",
    "India–USA Trade and Export Advisory": "भारत–अमेरिका व्यापार और निर्यात परामर्श",
    "For businesses across India selling to the United States: export readiness, the India–USA Trade Facilitation Portal profile, GST on exports, FEMA and incentives.": "अमेरिका को निर्यात करने वाले भारतीय व्यवसायों के लिए: निर्यात तैयारी, ट्रेड फैसिलिटेशन पोर्टल प्रोफ़ाइल, निर्यात पर GST, FEMA और प्रोत्साहन।",

    // Overseas section
    "Outsourced Accounting for Overseas Accounting and CPA Firms": "विदेशी अकाउंटिंग और CPA फर्मों के लिए आउटसोर्स्ड अकाउंटिंग",
    "Back-office accounting for CPA and accounting firms outside India. The overseas firm reviews the work and keeps its own client relationship.": "भारत से बाहर की CPA और अकाउंटिंग फर्मों के लिए बैक-ऑफिस अकाउंटिंग। कार्य की समीक्षा और ग्राहक संबंध पूरी तरह विदेशी फर्म के पास रहते हैं।",
    "The work is done in the firm's own systems, under a non-disclosure agreement, from accountant view access and bank statements. No bank login is asked for. Local tax filing, audit opinions and sign-off stay with the overseas firm.": "कार्य गोपनीयता समझौते (NDA) के तहत, फर्म के अपने सिस्टम में अकाउंटेंट व्यू-एक्सेस और बैंक स्टेटमेंट के माध्यम से किया जाता है। बैंक लॉगिन नहीं मांगा जाता। स्थानीय टैक्स फाइलिंग और साइन-ऑफ विदेशी फर्म द्वारा ही किए जाते हैं।",
    "Details on the Services page →": "सेवाएं पृष्ठ पर विवरण देखें →",
    "What the work covers": "कार्य में क्या शामिल है",
    "Bookkeeping and ledger clean-up": "बुककीपिंग और लेजर क्लीन-अप",
    "Bank, card and ledger reconciliation": "बैंक, कार्ड और लेजर मिलान (Reconciliation)",
    "Accounts payable and receivable records": "देय (AP) और प्राप्य (AR) खातों का संधारण",
    "Month-end schedules and draft financial statements": "माह-अंत शेड्यूल और ड्राफ्ट वित्तीय विवरण",
    "Excel workings and reports": "एक्सेल वर्किंग्स और रिपोर्ट्स",
    "UAE VAT return workings and corporate tax workpapers, for the firm's review": "फर्म की समीक्षा के लिए UAE VAT रिटर्न वर्किंग्स और कॉर्पोरेट टैक्स वर्कपेपर्स",

    // Appeal timeline
    "From tax order to tribunal": "टैक्स आदेश से ट्रिब्यूनल तक की प्रक्रिया",
    "If a GST or income tax officer passes an order against you, you can appeal. Each step has a fixed time limit, counted from the date the order reaches you.": "यदि GST या आयकर अधिकारी आपके विरुद्ध कोई आदेश पारित करते हैं, तो आप अपील कर सकते हैं। प्रत्येक चरण की एक निश्चित समय-सीमा होती है, जो आदेश प्राप्त होने की तिथि से गिनी जाती है।",
    "Order of the officer": "अधिकारी का आदेश",
    "Demand order in Form GST DRC-07": "फॉर्म GST DRC-07 में डिमांड आदेश",
    "First appeal": "प्रथम अपील",
    "To the Appellate Authority, Form GST APL-01, with pre-deposit of 10% of the disputed tax": "अपीलीय प्राधिकारी के समक्ष फॉर्म GST APL-01 में, विवादित टैक्स के 10% प्री-डिपॉज़िट के साथ",
    "3 months": "3 महीने",
    "GST Appellate Tribunal": "GST अपीलीय ट्रिब्यूनल (GSTAT)",
    "Form GST APL-05, with a further pre-deposit of 10% of the disputed tax": "फॉर्म GST APL-05 में, विवादित टैक्स के अतिरिक्त 10% प्री-डिपॉज़िट के साथ",
    "High Court": "उच्च न्यायालय (High Court)",
    "Only on a substantial question of law": "केवल विधि के महत्वपूर्ण प्रश्न (Substantial question of law) पर",
    "Assessment order": "कर निर्धारण आदेश (Assessment Order)",
    "Order of the Assessing Officer, with a notice of demand": "कर निर्धारण अधिकारी का आदेश एवं डिमांड नोटिस",
    "To the Commissioner (Appeals) or Joint Commissioner (Appeals), Form 99 (Form 35 under the old Act), online": "कमिश्नर (अपील्स) या जॉइंट कमिश्नर (अपील्स) के समक्ष ऑनलाइन फॉर्म 99 (पुराने अधिनियम में फॉर्म 35)",
    "30 days": "30 दिन",
    "Income Tax Appellate Tribunal": "आयकर अपीलीय ट्रिब्यूनल (ITAT)",
    "Form 115 (Form 36 under the old Act); the ITAT has a bench at Ranchi": "फॉर्म 115 (पुराने अधिनियम में फॉर्म 36); रांची में ITAT की पीठ स्थित है",
    "2 months from month-end": "माह के अंत से 2 महीने",

    // Partners, Guides, Videos, Offices (Homepage)
    "The partners": "फर्म के साझेदार (पार्टनर्स)",
    "4 partners, all Chartered Accountants, and 5 professional team members. The managing partner has been in practice since 2013.": "4 साझेदार (सभी चार्टर्ड अकाउंटेंट्स) और 5 पेशेवर टीम सदस्य। प्रबंध साझेदार वर्ष 2013 से प्रैक्टिस में हैं।",
    "Founder and Managing Partner · B.Com (Hons.), FCA": "संस्थापक एवं प्रबंध साझेदार · B.Com (Hons.), FCA",
    "Partner · B.Com (Hons.), ACA": "साझेदार · B.Com (Hons.), ACA",
    "Partner · B.Com, ACA": "साझेदार · B.Com, ACA",
    "About the firm, the partners and the team →": "फर्म, साझेदारों और टीम के बारे में जानें →",
    "Guides": "मार्गदर्शिकाएं (लेख)",
    "On GST, income tax and Jharkhand subsidy, for general education only. Check the date of each article.": "GST, आयकर और झारखंड सब्सिडी पर केवल सामान्य जानकारी हेतु लेख। कृपया प्रत्येक लेख की तिथि अवश्य देखें।",
    "All articles and official portals →": "सभी लेख और आधिकारिक पोर्टल देखें →",
    "Tax law, explained in Hindi": "टैक्स कानून — आसान हिंदी में",
    "Short videos by CA Shreekant Sharma on GST, income tax and Jharkhand industrial subsidy.": "GST, आयकर और झारखंड औद्योगिक सब्सिडी पर CA श्रीकांत शर्मा द्वारा हिंदी में संक्षिप्त वीडियो।",
    "Go to videos": "वीडियो देखें",
    "General tax updates on WhatsApp": "व्हाट्सएप पर सामान्य टैक्स अपडेट्स",
    "Short updates on GST, income tax and Jharkhand subsidies, for general education only.": "GST, आयकर और झारखंड सब्सिडी पर संक्षिप्त जानकारी, केवल सामान्य शिक्षा के लिए।",
    "Join the WhatsApp channel": "व्हाट्सएप चैनल से जुड़ें",
    "Closed on Sundays and public holidays.": "रविवार और सार्वजनिक अवकाश के दिन कार्यालय बंद रहता है।",
    "Ranchi, principal office": "रांची, प्रमुख कार्यालय",
    "Khunti, branch office": "खूंटी, शाखा कार्यालय",
    "Open in Google Maps": "गूगल मैप्स में खोलें",
    "Khunti office page": "खूंटी कार्यालय पृष्ठ",
    "Google Maps": "गूगल मैप्स",

    // About Page
    "About the firm": "फर्म के बारे में",
    "Facts about the firm, its partners and its team.": "फर्म, इसके साझेदारों और पेशेवर टीम से जुड़े तथ्य।",
    "The firm": "फर्म का परिचय",
    "A partnership firm of Chartered Accountants in Jharkhand": "झारखंड में चार्टर्ड अकाउंटेंट्स की एक साझेदारी फर्म",
    "Shreekant Sharma & Associates is a partnership firm of Chartered Accountants, registered with the Institute of Chartered Accountants of India. The firm was established on 13 January 2015. The principal office is in Ranchi, Jharkhand, and the branch office is in Khunti, Jharkhand.": "श्रीकांत शर्मा एंड एसोसिएट्स भारतीय चार्टर्ड अकाउंटेंट्स संस्थान (ICAI) में पंजीकृत चार्टर्ड अकाउंटेंट्स की एक साझेदारी फर्म है। इसकी स्थापना 13 जनवरी 2015 को हुई थी। प्रमुख कार्यालय रांची, झारखंड में और शाखा कार्यालय खूंटी, झारखंड में स्थित है।",
    "The firm has 4 partners, who are all Chartered Accountants, and 5 professional team members. The managing partner has been in practice since 2013.": "फर्म में 4 साझेदार हैं, जो सभी चार्टर्ड अकाउंटेंट्स हैं, तथा 5 पेशेवर टीम सदस्य हैं। प्रबंध साझेदार वर्ष 2013 से प्रैक्टिस में हैं।",
    "Name": "नाम",
    "Constitution": "गठन",
    "Partnership firm": "साझेदारी फर्म (Partnership Firm)",
    "Ranchi, Jharkhand": "रांची, झारखंड",
    "Khunti, Jharkhand": "खूंटी, झारखंड",
    "Qualifications and ICAI membership numbers of each partner.": "प्रत्येक साझेदार की शैक्षणिक योग्यता और ICAI सदस्यता संख्या।",
    "Founder and Managing Partner": "संस्थापक एवं प्रबंध साझेदार",
    "Partner": "साझेदार (Partner)",
    "ICAI Membership No. 416068": "ICAI सदस्यता संख्या 416068",
    "ICAI Membership No. 423346": "ICAI सदस्यता संख्या 423346",
    "ICAI Membership No. 468132": "ICAI सदस्यता संख्या 468132",
    "ICAI Membership No. 469582": "ICAI सदस्यता संख्या 469582",
    "Registered Valuer, Securities and Financial Assets, IBBI Reg. No. IBBI/RV/06/2020/13513": "पंजीकृत मूल्यांकनकर्ता (प्रतिभूतियां एवं वित्तीय संपत्तियां), IBBI पंजीकरण संख्या IBBI/RV/06/2020/13513",
    "ICAI post-qualification courses: DISA (Information Systems Audit), FAFD (Forensic Accounting and Fraud Detection), CCAB (Concurrent Audit of Banks)": "ICAI पोस्ट-क्वालिफिकेशन प्रमाणपत्र: DISA (सूचना प्रणाली ऑडिट), FAFD (फोरेंसिक अकाउंटिंग एवं फ्रॉड डिटेक्शन), CCAB (बैंकों का कॉन्करेंट ऑडिट)",
    "Qualified as a Chartered Accountant in 2012. In practice since 2013.": "वर्ष 2012 में चार्टर्ड अकाउंटेंट उत्तीर्ण। वर्ष 2013 से प्रैक्टिस में।",
    "Qualified in 2013. With the firm since 2013. Partner since 20 July 2021.": "वर्ष 2013 में उत्तीर्ण। 2013 से फर्म के साथ। 20 जुलाई 2021 से साझेदार।",
    "Qualified in 2022. Partner since 26 March 2025.": "वर्ष 2022 में उत्तीर्ण। 26 मार्च 2025 से साझेदार।",
    "Qualified in 2022. Partner since 10 July 2026.": "वर्ष 2022 में उत्तीर्ण। 10 जुलाई 2026 से साझेदार।",
    "Team": "टीम",
    "The team": "पेशेवर टीम",
    "Professional team members of the firm.": "फर्म के पेशेवर टीम सदस्य।",

    // Services Page
    "Practice areas": "कार्य क्षेत्र",
    "The firm gives these services within the rules of the Institute of Chartered Accountants of India and the law. The firm does not quote fees on this website.": "फर्म ये सेवाएं भारतीय चार्टर्ड अकाउंटेंट्स संस्थान (ICAI) के नियमों और कानून के अंतर्गत प्रदान करती है। फर्म इस वेबसाइट पर शुल्क (फीस) प्रकाशित नहीं करती।",
    "Replies to GST notices, refunds, department audits, search cases and appeals.": "GST नोटिस के जवाब, रिफंड, विभागीय ऑडिट, सर्च मामले और अपील।",
    "Replies to notices such as ASMT-10, DRC-01A and DRC-01": "ASMT-10, DRC-01A और DRC-01 जैसे नोटिसों के जवाब",
    "First appeals before the Appellate Authority (Form GST APL-01)": "अपीलीय प्राधिकारी के समक्ष प्रथम अपील (फॉर्म GST APL-01)",
    "Appeals before the GST Appellate Tribunal": "GST अपीलीय ट्रिब्यूनल (GSTAT) के समक्ष अपील",
    "Refund of GST": "GST रिफंड आवेदन और प्रक्रिया",
    "GST audit and special audit by the department": "विभाग द्वारा GST ऑडिट एवं विशेष ऑडिट",
    "Inspection, search and seizure": "निरीक्षण, सर्च और सीज़र मामले",
    "Personal hearings before the adjudicating officer": "निर्णायक अधिकारी के समक्ष व्यक्तिगत सुनवाई",
    "Working of pre-deposit and stay of recovery": "प्री-डिपॉज़िट की गणना और वसूली पर स्थगन",
    "Rectification of orders": "आदेशों में त्रुटि सुधार (Rectification)",
    "Help in scrutiny and faceless assessments, and appeals against the orders.": "स्क्रूटनी व फेसलेस असेसमेंट में सहायता तथा आदेशों के विरुद्ध अपील।",
    "Replies in scrutiny and faceless assessment": "स्क्रूटनी और फेसलेस असेसमेंट में जवाब दाखिल करना",
    "Appeals before the Commissioner (Appeals) and Joint Commissioner (Appeals)": "कमिश्नर (अपील्स) और जॉइंट कमिश्नर (अपील्स) के समक्ष अपील",
    "Appeals before the Income Tax Appellate Tribunal": "आयकर अपीलीय ट्रिब्यूनल (ITAT) के समक्ष अपील",
    "Search and seizure cases": "सर्च और सीज़र मामले",
    "Applications for stay of demand": "डिमांड पर स्थगन (Stay of Demand) के आवेदन",
    "Rectification of mistakes in orders": "आदेशों की त्रुटियों का सुधार",
    "Study of which state policy applies to a unit": "इकाई पर कौन सी राज्य नीति लागू होती है, इसका अध्ययन",
    "Project reports and investment details for the claim": "क्लेम के लिए प्रोजेक्ट रिपोर्ट और निवेश का विवरण",
    "Chartered Accountant certificates that the schemes ask for": "योजनाओं द्वारा अपेक्षित चार्टर्ड अकाउंटेंट प्रमाणपत्र (UDIN सहित)",
    "Checking claim papers against the policy and its rules": "नीति और नियमों के अनुसार क्लेम दस्तावेज़ों की जांच",
    "GST registration and monthly returns": "GST पंजीकरण और मासिक/त्रैमासिक रिटर्न",
    "GST annual return (GSTR-9) and reconciliation statement (GSTR-9C)": "GST वार्षिक रिटर्न (GSTR-9) और मिलान विवरण (GSTR-9C)",
    "GST audit and tax audit": "GST ऑडिट और टैक्स ऑडिट",
    "Income tax returns": "आयकर रिटर्न (ITR)",
    "TDS and TCS returns and advice": "TDS और TCS रिटर्न तथा परामर्श",
    "Books of account, financial statements and finance": "लेखा पुस्तकें, वित्तीय विवरण और वित्त",
    "Company incorporation, start-up advice and annual ROC filings with the Ministry of Corporate Affairs": "कंपनी निगमन, स्टार्ट-अप मार्गदर्शन और कॉर्पोरेट कार्य मंत्रालय (MCA) में वार्षिक ROC फाइलिंग",
    "Audits under law and audits that banks and businesses ask for.": "कानूनी ऑडिट तथा बैंकों एवं व्यवसायों द्वारा कराए जाने वाले ऑडिट।",
    "Statutory audit of companies, trusts and societies": "कंपनियों, ट्रस्टों और सोसायटियों का वैधानिक ऑडिट",
    "Bank branch, concurrent and stock audit": "बैंक शाखा, कॉन्करेंट और स्टॉक ऑडिट",
    "Internal audit": "आंतरिक ऑडिट (Internal Audit)",
    "Forensic audit, fraud detection and investigation": "फोरेंसिक ऑडिट, धोखाधड़ी पहचान और जांच (FAFD)",
    "Information systems audit": "सूचना प्रणाली ऑडिट (DISA)",
    "Valuation of shares for income tax, company law and FEMA purposes": "आयकर, कंपनी कानून और FEMA के लिए शेयरों का मूल्यांकन",
    "Valuation of securities and financial assets under the Companies Act, 2013": "कंपनी अधिनियम, 2013 के अंतर्गत प्रतिभूतियों और वित्तीय संपत्तियों का मूल्यांकन",
    "Papers that a bank needs to study a loan proposal, and management consultancy.": "बैंक ऋण प्रस्ताव के लिए आवश्यक वित्तीय दस्तावेज़ और प्रबंधन परामर्श।",
    "Project reports": "प्रोजेक्ट रिपोर्ट (DPR)",
    "CMA data and projected financial statements": "CMA डेटा और अनुमानित वित्तीय विवरण",
    "Due diligence": "ड्यू डिलिजेंस (Due Diligence)",
    "Management consultancy": "प्रबंधन परामर्श (Management Consultancy)",
    "Detailed overview: GST & Income Tax Notices and Appeals →": "विस्तृत विवरण: GST और आयकर नोटिस व अपील →",
    "Read GST appeal guide": "GST अपील गाइड पढ़ें",
    "Detailed overview: Outsourced Accounting for Overseas CPA Firms →": "विस्तृत विवरण: विदेशी CPA फर्मों के लिए आउटसोर्स्ड अकाउंटिंग →",
    "Detailed overview: Income Tax Assessments & Appeals →": "विस्तृत विवरण: आयकर निर्धारण और अपील →",
    "Read Income Tax appeal guide": "आयकर अपील गाइड पढ़ें",
    "Detailed overview: Jharkhand Industrial Subsidy →": "विस्तृत विवरण: झारखंड औद्योगिक सब्सिडी →",
    "Browse all Jharkhand & central schemes": "झारखंड और केंद्र की सभी योजनाएं देखें",
    "Detailed overview: Audit, DISA & Forensic Assurance →": "विस्तृत विवरण: ऑडिट, DISA और फोरेंसिक एश्योरेंस →",
    "Detailed overview: IBBI Registered Valuation →": "विस्तृत विवरण: IBBI पंजीकृत मूल्यांकन →",

    // Contact Page
    "Addresses, phone numbers and office hours of the Ranchi and Khunti offices.": "रांची और खूंटी कार्यालयों के पते, फोन नंबर और कार्यालय समय।",
    "Ranchi": "रांची",
    "Khunti": "खूंटी",
    "Khunti office details": "खूंटी कार्यालय का विवरण",
    "Phone, WhatsApp and email": "फोन, व्हाट्सएप और ईमेल",
    "Reach the office": "कार्यालय से संपर्क करें",
    "Phone": "फोन",
    "WhatsApp": "व्हाट्सएप",
    "Email": "ईमेल",
    "Written enquiries received during working hours are usually answered within one working day.": "कार्यदिवस के दौरान प्राप्त लिखित पूछताछ का उत्तर सामान्यतः एक कार्यदिवस के भीतर दिया जाता है।",
    "Office hours": "कार्यालय समय",
    "When the office is open": "कार्यालय खुलने का समय",
    "Monday to Saturday": "सोमवार से शनिवार",
    "10:30 AM to 7:30 PM": "सुबह 10:30 से शाम 7:30 बजे",
    "Sunday": "रविवार",
    "Public holidays": "सार्वजनिक अवकाश",
    "Closed": "बंद",
    "General tax updates": "सामान्य टैक्स अपडेट्स",
    "The firm shares short updates on GST, income tax and Jharkhand subsidies, for general education only.": "फर्म GST, आयकर और झारखंड सब्सिडी से जुड़ी संक्षिप्त जानकारी केवल सामान्य शिक्षा के उद्देश्य से साझा करती है।",
    "Join our WhatsApp channel": "हमारे व्हाट्सएप चैनल से जुड़ें",
    "Ranchi — Principal office": "रांची — प्रमुख कार्यालय",
    "Khunti — Branch office": "खूंटी — शाखा कार्यालय",
    "(also WhatsApp)": "(व्हाट्सएप भी उपलब्ध)"
  };

  // HTML-level translations for mixed inline-link paragraphs (footer fine print, homepage note)
  var HI_HTML = {
    "home_note": 'यह वेबसाइट केवल फर्म की सामान्य जानकारी देती है। यह कोई विज्ञापन या कार्य की याचना नहीं है। यहां दी गई कोई भी सामग्री आपके विशेष मामले के लिए पेशेवर सलाह नहीं है। कृपया <a href="disclaimer.html">अस्वीकरण (Disclaimer)</a> पढ़ें।',
    "home_route_note": 'केवल सामान्य जानकारी हेतु। समय-सीमा और प्री-डिपॉज़िट के नियम बदल सकते हैं; अपने मामले के लिए आदेश और वर्तमान कानून अवश्य पढ़ें। विस्तृत विवरण <a href="articles/gst-first-appeal.html">GST अपील</a> और <a href="articles/income-tax-appeal.html">आयकर अपील</a> लेखों में देखें।',
    "foot_fine": 'यह वेबसाइट भारतीय चार्टर्ड अकाउंटेंट्स संस्थान (ICAI) के दिशानिर्देशों के अनुसार फर्म की सामान्य जानकारी देती है। यह विज्ञापन या कार्य की याचना नहीं है। लेख और वीडियो केवल सामान्य शिक्षा के लिए हैं, आपके मामले के लिए सलाह नहीं। <a href="{P}disclaimer.html">अस्वीकरण</a> · <a href="{P}privacy-policy.html">गोपनीयता नीति</a>।'
  };

  function getStored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setStored(val) {
    try { localStorage.setItem(KEY, val); } catch (e) {}
  }

  function walkTextNodes(root, fn) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent) continue;
      var tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") continue;
      if (parent.closest && parent.closest("#lang-toggle")) continue;
      fn(node);
    }
  }

  var textRecords = null;
  var htmlRecords = [];

  function snapshotEnglish() {
    if (textRecords !== null) return;
    textRecords = [];
    walkTextNodes(document.body, function (node) {
      var raw = node.nodeValue;
      var trimmed = raw.trim();
      if (trimmed && Object.prototype.hasOwnProperty.call(HI, trimmed)) {
        var lead = raw.match(/^\s*/)[0];
        var trail = raw.match(/\s*$/)[0];
        textRecords.push({ node: node, en: raw, hi: lead + HI[trimmed] + trail });
      }
    });

    var hNote = document.querySelector("p.h-note");
    if (hNote) {
      htmlRecords.push({ el: hNote, en: hNote.innerHTML, hi: HI_HTML.home_note });
    }
    var hRouteNote = document.querySelector("p.h-rn");
    if (hRouteNote) {
      htmlRecords.push({ el: hRouteNote, en: hRouteNote.innerHTML, hi: HI_HTML.home_route_note });
    }
    var fineFirst = document.querySelector("footer.foot .fine p:first-child");
    if (fineFirst) {
      var discLink = fineFirst.querySelector("a");
      var href = discLink ? discLink.getAttribute("href") : "disclaimer.html";
      var prefix = href.indexOf("../") === 0 ? "../" : (href.indexOf("/") === 0 ? "/" : "");
      htmlRecords.push({
        el: fineFirst,
        en: fineFirst.innerHTML,
        hi: HI_HTML.foot_fine.replace(/\{P\}/g, prefix)
      });
    }
  }

  function applyLang(lang) {
    snapshotEnglish();
    var isHi = lang === "hi";
    document.documentElement.lang = isHi ? "hi" : "en";
    document.documentElement.setAttribute("data-lang", isHi ? "hi" : "en");

    for (var i = 0; i < textRecords.length; i++) {
      textRecords[i].node.nodeValue = isHi ? textRecords[i].hi : textRecords[i].en;
    }
    for (var j = 0; j < htmlRecords.length; j++) {
      htmlRecords[j].el.innerHTML = isHi ? htmlRecords[j].hi : htmlRecords[j].en;
    }

    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", isHi ? "true" : "false");
      btn.setAttribute("aria-label", isHi ? "Switch language to English" : "भाषा हिंदी में बदलें");
    }
  }

  function init() {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;

    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    var initial = (q === "hi" || q === "en") ? q : (getStored() || "en");

    if (initial === "hi") {
      applyLang("hi");
      if (q === "hi") setStored("hi");
    } else {
      document.documentElement.setAttribute("data-lang", "en");
      btn.setAttribute("aria-pressed", "false");
    }

    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-lang") === "hi" ? "en" : "hi";
      applyLang(next);
      setStored(next);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
