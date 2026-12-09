const QUESTIONS = [
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "A 62-year-old average-risk man asks whether he should have a PSA test. USPSTF assigns PSA screening for ages 55 to 69 a grade C. What does that grade mean for this visit?",
    "options": {
      "A": "Screening is recommended for every man and must be offered without cost sharing under federal law.",
      "B": "Screening should be discouraged because harms outweigh benefits for men in this particular age group.",
      "C": "Offer it selectively after discussing the small net benefit, guided by his values.",
      "D": "Evidence is insufficient to judge benefits and harms, so no recommendation can be made at present."
    },
    "answer": "C",
    "explanation": "Grade C means at least moderate certainty that the net benefit is small, so the service is offered selectively through shared decision-making that weighs his values against the risks of biopsy and overtreatment. Universal recommendation with no-cost coverage describes the two highest grades. Discouraging the test describes grade D, which applies to men 70 and older. Saying evidence is insufficient describes grade I, a different statement about uncertainty rather than a small, well-measured benefit.",
    "id": 1
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "A healthy 45-year-old man with no skin complaints asks for a clinician-performed whole-body skin examination to screen for skin cancer. How should you describe the evidence?",
    "options": {
      "A": "Evidence is insufficient to weigh benefits and harms, so individualize the decision and explain the uncertainty.",
      "B": "Evidence shows a clear mortality benefit from earlier detection, so annual examination is recommended for every adult.",
      "C": "Evidence shows harms exceed benefits for this service, so you should decline the examination entirely.",
      "D": "Evidence supports examination only for adults older than seventy, who carry nearly all melanoma deaths."
    },
    "answer": "A",
    "explanation": "The Task Force gives visual skin examination by a clinician in asymptomatic adults a grade I, meaning the balance of benefit and harm cannot be determined, so you explain the uncertainty and individualize the decision. Claiming a clear mortality benefit overstates the evidence. Declining the examination entirely would apply a grade D logic that was never assigned. Restricting examination to those older than seventy invents an age rule that no recommendation states.",
    "id": 2
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "A new blood test for a deadly cancer is reported to raise five-year survival from 40 percent to 70 percent, yet cancer deaths per 100,000 people in screened regions are unchanged. What is the best explanation?",
    "options": {
      "A": "The test has poor specificity and produces many false positive results in healthy people.",
      "B": "The test detects only the most aggressive tumors, which grow rapidly between screening rounds.",
      "C": "Randomization failed because screened participants were younger than unscreened participants in every trial.",
      "D": "Earlier diagnosis lengthened measured survival without delaying death, which is lead-time bias."
    },
    "answer": "D",
    "explanation": "Detecting disease earlier starts the survival clock sooner, so survival measured from diagnosis rises even when the date of death does not change; flat population mortality is the giveaway. Poor specificity would produce false alarms but would not by itself raise survival among true cases. Detecting only aggressive tumors is the reverse of length-time bias, which favors indolent disease. A failed randomization is an invented explanation with no support in the stem.",
    "id": 3
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "A screening test has 90 percent sensitivity and 95 percent specificity. It is used in 10,000 people with a disease prevalence of 1 percent. About what share of positive results are true positives?",
    "options": {
      "A": "About 90 percent, because sensitivity gives the chance that a positive result is truly real.",
      "B": "About 15 percent, because roughly 90 true positives are outnumbered by about 495 false positives.",
      "C": "About 50 percent, because sensitivity and specificity average to give a balanced predictive value.",
      "D": "About 95 percent, because specificity gives the chance that a positive result is truly real."
    },
    "answer": "B",
    "explanation": "With 100 diseased people, 90 test positive, and among 9,900 healthy people 5 percent, about 495, also test positive, so the positive predictive value is 90 divided by 585, roughly 15 percent. Sensitivity describes the share of diseased people detected, not the share of positives that are real. Averaging the two properties has no mathematical meaning. Specificity describes the share of healthy people who test negative and says nothing directly about positive results.",
    "id": 4
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "In a trial, 5 per 1,000 unscreened people and 4 per 1,000 screened people die of a cancer over ten years. What is the approximate number needed to screen to prevent one death?",
    "options": {
      "A": "About 5, because five deaths occurred per thousand in the unscreened group over ten years.",
      "B": "About 100, because the absolute risk reduction equals exactly one percentage point of baseline.",
      "C": "About 20, because the relative risk reduction is twenty percent of the baseline risk.",
      "D": "About 1,000, because the absolute risk reduction is one death per thousand screened."
    },
    "answer": "D",
    "explanation": "The absolute risk reduction is 5 minus 4 per 1,000, which is 0.001, and the number needed to screen is its reciprocal, about 1,000 over ten years. Using the baseline deaths as the answer confuses event rate with benefit. One percentage point would be 10 per 1,000, not 1 per 1,000, so the figure of 100 is a decimal error. Twenty percent is the relative reduction, and the reciprocal of a relative reduction is not a number needed to screen.",
    "id": 5
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "Which body issues the vaccine recommendations that, once adopted by the CDC director, form the federal immunization schedules and drive insurance coverage?",
    "options": {
      "A": "The Advisory Committee on Immunization Practices, whose advice becomes the schedule after CDC adoption.",
      "B": "The US Preventive Services Task Force, through its letter grades for routine adult vaccines and boosters.",
      "C": "The American Cancer Society, through its annual cancer prevention guideline updates and screening statements.",
      "D": "The American College of Obstetricians and Gynecologists, through its practice bulletins and committee opinions alone."
    },
    "answer": "A",
    "explanation": "ACIP advises the CDC and its adopted recommendations define the published schedules and many coverage rules. The Task Force grades preventive services such as screening and counseling but does not write immunization schedules. The cancer society writes cancer screening and prevention guidance, not federal vaccine schedules. The obstetric college issues practice guidance for pregnancy and gynecologic care and may endorse vaccines, but its bulletins do not establish the federal schedule.",
    "id": 6
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "A 42-year-old woman at average risk asks whether to begin mammography now or wait until 50, as her friend did. Recommendations conflict. What is the best answer when no source is named?",
    "options": {
      "A": "Defer screening until age fifty because earlier mammography has no proven mortality benefit in women at average risk.",
      "B": "Obtain annual mammography and breast MRI beginning now because she is above ordinary risk.",
      "C": "Recommend mammography every two years now, noting it matches the USPSTF grade B recommendation.",
      "D": "Begin with clinical breast examination alone, since it replaces imaging before forty-five."
    },
    "answer": "C",
    "explanation": "USPSTF recommends biennial mammography from 40 to 74, and other bodies at least allow the option at 40, so offering screening now is the common ground. Deferring until 50 follows an outdated rule and contradicts current recommendations. Annual imaging with MRI is reserved for women with a lifetime risk of about 20 percent or more, which her average risk excludes. Clinical breast examination alone is not an accepted substitute for imaging at any age.",
    "id": 7
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "A clinician needs a test to rule out a serious disease in a patient with a low pretest probability. Which test characteristic is most helpful when the result is negative?",
    "options": {
      "A": "High specificity, because a negative result then excludes disease in nearly everyone tested.",
      "B": "High sensitivity, because few diseased people test negative, so a negative result excludes disease.",
      "C": "High positive predictive value, which stays constant across every population, every prevalence, and every clinical setting.",
      "D": "High prevalence, which raises the negative predictive value of every possible test performed."
    },
    "answer": "B",
    "explanation": "A sensitive test misses few cases, so its negative result reliably excludes disease. High specificity helps a positive result rule disease in, not a negative result rule it out. Positive predictive value changes with prevalence, so it cannot be constant across populations. A higher prevalence actually lowers the negative predictive value, since more diseased people are among the negatives.",
    "id": 8
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "After a region adopts widespread screening for a cancer, diagnosed cases double and early-stage cases dominate, but cancer deaths remain flat. What phenomenon best explains the rise?",
    "options": {
      "A": "Overdiagnosis, the detection of true cancers that would never have caused symptoms or death.",
      "B": "Information bias, caused by clinicians recalling prior exposures differently in screened patients.",
      "C": "Interval cancer, meaning aggressive tumors that appear between scheduled screening rounds.",
      "D": "Healthy volunteer effect, in which unusually healthy people are more likely to attend screening."
    },
    "answer": "A",
    "explanation": "A surge in incidence of early disease without a fall in mortality is the signature of overdiagnosis, because many of the detected cancers would never have progressed. Recall differences describe information bias in case-control studies and do not change cancer counts. Interval cancers are aggressive tumors that surface between screens and would not inflate early-stage diagnoses. The healthy volunteer effect makes screened people look healthier but does not create new diagnoses.",
    "id": 9
  },
  {
    "domain": "guideline_literacy",
    "chapter": 1,
    "question": "A healthy 30-year-old woman with no family history requests CA-125 and transvaginal ultrasound to screen for ovarian cancer. USPSTF grade for asymptomatic average-risk women is D. What is the best response?",
    "options": {
      "A": "Order both tests annually since early detection of ovarian cancer is known to improve survival in average-risk women.",
      "B": "Order the ultrasound alone every three years because it is safer than blood testing alone.",
      "C": "Order CA-125 alone each year and refer only if the value exceeds the normal range.",
      "D": "Decline screening, explaining that it rarely finds cancer early and causes surgery from false positives."
    },
    "answer": "D",
    "explanation": "Grade D reflects moderate or high certainty of no net benefit, because screening has not reduced ovarian cancer deaths and false positives lead to surgery with complications. Annual combined testing and its variants all offer a service the Task Force advises against. Ultrasound alone every three years is still screening with the same harm profile. CA-125 alone is nonspecific and is elevated in many benign conditions, so repeating it yearly compounds the false-positive problem.",
    "id": 10
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 47-year-old average-risk woman with no family history asks how often she should have a mammogram according to the US Preventive Services Task Force. What is the best answer?",
    "options": {
      "A": "Every year from now until age seventy-four, then individualize decisions beyond that age.",
      "B": "Every two years from age forty through age seventy-four, then insufficient evidence afterward.",
      "C": "Every three years until age fifty, then every year while her health remains good.",
      "D": "Once at age fifty, followed by repeat imaging only if a lump is found."
    },
    "answer": "B",
    "explanation": "The Task Force recommends biennial screening mammography from 40 to 74 and rates evidence at 75 and older as insufficient. Annual intervals reflect the American Cancer Society approach for women under 55, not the Task Force. A three-year interval with a switch to yearly imaging matches no major recommendation. A single mammogram at fifty followed by symptom-driven imaging describes an outdated approach that no current body endorses.",
    "id": 11
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 52-year-old woman with no personal or family history of breast cancer has heterogeneously dense breasts on her normal screening mammogram. She asks whether she needs additional imaging. What is the best response?",
    "options": {
      "A": "Order annual breast MRI because density above fifty percent defines high lifetime risk for every woman.",
      "B": "Order whole-breast ultrasound every year because it replaces mammography in dense tissue for all women.",
      "C": "Tell her the density is normal and needs no discussion because notification is optional for facilities.",
      "D": "Explain that evidence for supplemental imaging is insufficient and individualize the decision together."
    },
    "answer": "D",
    "explanation": "The Task Force found insufficient evidence on supplemental imaging after a negative mammogram in women with dense breasts, so the decision is shared and individualized. Density alone does not place a woman in the high-risk group that qualifies for routine MRI. Ultrasound supplements and never replaces mammography. Density notification is a required part of the written mammography result, so discussing it is appropriate.",
    "id": 12
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 30-year-old woman whose mother had breast cancer at age 41 and whose maternal aunt had ovarian cancer at age 50 asks about breast screening. What is the best next step?",
    "options": {
      "A": "Refer for genetic counseling, since her family history suggests a possible BRCA variant.",
      "B": "Begin mammography every two years now because she is within the average-risk starting range.",
      "C": "Wait until forty and start annual mammography, regardless of any genetic test results.",
      "D": "Order a breast ultrasound alone every year, which avoids radiation and replaces imaging."
    },
    "answer": "A",
    "explanation": "Breast and ovarian cancers in close relatives at young ages meet criteria for genetic counseling and testing, and carriers begin annual MRI and mammography earlier than average-risk women. Biennial mammography at an average-risk schedule underestimates her risk and misses MRI. Waiting until forty ignores the high-risk pathway. Ultrasound alone is not an accepted surveillance strategy for high-risk women, who need MRI added to mammography.",
    "id": 13
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 26-year-old woman finds a firm, mobile, nontender 2 cm breast mass. She has no family history. Which is the best first imaging test?",
    "options": {
      "A": "Screening mammography in both breasts, because every breast mass needs mammographic evaluation before anything else.",
      "B": "Breast MRI with contrast, because it has the highest sensitivity for any palpable mass.",
      "C": "Targeted breast ultrasound, because young dense tissue limits mammography and spares her radiation.",
      "D": "Observation through one menstrual cycle without imaging, with return only if the mass grows."
    },
    "answer": "C",
    "explanation": "Under 30, ultrasound is the first test for a palpable mass, since young breast tissue is dense and radiation is less desirable. Screening mammography is the wrong tool for a palpable mass and not first line under 30. MRI is not used as the first imaging test for a mass. Waiting a cycle is acceptable only for diffuse nodularity, not for a discrete firm mass, which needs imaging.",
    "id": 14
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 58-year-old woman has a screening mammogram read as BI-RADS 3 for a small, circumscribed mass. What is the most appropriate management?",
    "options": {
      "A": "Immediate core needle biopsy because any new mass in a postmenopausal woman needs tissue.",
      "B": "Return to routine biennial screening because the result is considered negative for malignancy today.",
      "C": "Surgical excision of the mass because probably benign lesions often hide invasive cancer.",
      "D": "Short-interval follow-up imaging at six months, since the malignancy risk is under two percent."
    },
    "answer": "D",
    "explanation": "BI-RADS 3 means probably benign with a risk under about 2 percent, and the accepted plan is follow-up imaging at 6 months, continuing for up to two years. Immediate biopsy is for BI-RADS 4 and 5. Returning to routine screening without follow-up is the plan for categories 1 and 2. Excision of every probably benign lesion would produce many unnecessary operations.",
    "id": 15
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 24-year-old woman had normal cervical cytology at age 21, 22 and 23. She asks how often she should be screened now according to USPSTF. What is the best answer?",
    "options": {
      "A": "Annual cytology until thirty, because younger women have faster progression of precancerous lesions.",
      "B": "Cytology every three years, with HPV testing not used for this age group.",
      "C": "Cotesting every five years, since HPV testing is the more sensitive option.",
      "D": "Pause screening until age thirty, since cytology below that age is not recommended."
    },
    "answer": "B",
    "explanation": "At 21 to 29 the Task Force recommends cytology every 3 years and does not use HPV testing, since transient infection is common. Annual cytology was an older practice that increases false positives. Cotesting every five years is a 30-and-older option. Pausing screening until 30 contradicts the recommendation, which begins at 21 and continues without a gap.",
    "id": 16
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 36-year-old woman has a cotest showing ASC-US on cytology and a negative high-risk HPV result. Her previous screening was normal. What is the best next step?",
    "options": {
      "A": "Repeat cotesting in three years because the risk of high-grade disease is very low.",
      "B": "Immediate colposcopy because any atypical result requires direct visualization of the cervix.",
      "C": "Loop excision because ASC-US at this age commonly represents hidden high-grade disease.",
      "D": "Repeat cytology in six months, followed by colposcopy if the result is still abnormal."
    },
    "answer": "A",
    "explanation": "ASC-US with a negative HPV test carries a risk comparable to a normal result, so cotesting is repeated in 3 years. Colposcopy is for ASC-US with a positive HPV test. Excision without biopsy confirmation is not indicated for a low-risk result. Repeat cytology at six months is an older approach replaced by risk-based management.",
    "id": 17
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 67-year-old woman has had three consecutive normal cytology results over the past ten years, the latest two years ago, and no history of CIN2 or higher. What should you advise?",
    "options": {
      "A": "Continue annual cytology for as long as she remains sexually active, regardless of results.",
      "B": "Continue cotesting every five years until age seventy-five because earlier cancers occur in older women.",
      "C": "Stop cervical screening, since her negative screening history is adequate and risk is low.",
      "D": "Obtain one more HPV test and continue only if it shows any abnormality."
    },
    "answer": "C",
    "explanation": "Women older than 65 with adequate negative screening and no high-grade history should stop, and the documented record of three normal cytology results meets the definition. Annual testing and continued cotesting past 65 are not recommended in average-risk women. An additional HPV test is unnecessary once adequacy is established, and a positive result in a low-risk older woman would lead to avoidable procedures.",
    "id": 18
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 45-year-old woman underwent total hysterectomy with cervix removal for fibroids. Pathology showed no dysplasia, and she has never had abnormal cervical results. What is the best advice about cervical screening?",
    "options": {
      "A": "Continue cytology of the vaginal cuff every three years because cancer can arise anywhere there.",
      "B": "No further screening is needed because the cervix is gone and no high-grade disease existed.",
      "C": "Obtain annual HPV testing of the vaginal cuff for five years to confirm viral clearance after surgery.",
      "D": "Screen only if the hysterectomy was supracervical, since cervical tissue remains in that case."
    },
    "answer": "B",
    "explanation": "After hysterectomy with removal of the cervix for benign disease and no history of CIN2 or higher, screening provides no benefit and is not recommended. Vaginal cuff cytology is for those with a history of high-grade precancer or cancer. Annual cuff HPV testing is not a standard practice. Screening after a supracervical procedure applies only when cervical tissue remains, which does not describe a total hysterectomy.",
    "id": 19
  },
  {
    "domain": "screening_prevention",
    "chapter": 2,
    "question": "A 38-year-old woman has a primary high-risk HPV test with negative results, including for types 16 and 18, and she has never had an abnormal Pap result. What does the USPSTF recommend for her next cervical screening?",
    "options": {
      "A": "Repeat cytology in three years, because HPV testing alone is not accepted at her age.",
      "B": "Repeat the HPV test in one year to confirm the negative result before extending the interval.",
      "C": "Repeat primary HPV testing in five years, if she remains at average risk and has no new concerns.",
      "D": "Stop cervical screening now, since a single negative HPV result clears her for life."
    },
    "answer": "C",
    "explanation": "For women aged 30 to 65, primary high-risk HPV testing every five years is a recommended option, and a negative result in an average-risk woman supports that interval. Cytology every three years is an alternative strategy, not a requirement, and the USPSTF accepts HPV testing alone in this age group. A one-year repeat adds cost and anxiety without benefit after a clean negative. Screening continues until age 65 provided the criteria for stopping are met, so a single negative test does not end it.",
    "id": 20
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A 47-year-old man with average risk and no symptoms has never been screened for colorectal cancer. According to the USPSTF, what is the best recommendation?",
    "options": {
      "A": "Delay screening until age fifty, because the benefit in younger adults is not yet established.",
      "B": "Begin colonoscopy only if a first-degree relative has had cancer, regardless of his age.",
      "C": "Recommend screening only if he has symptoms or a positive family history of polyps.",
      "D": "Offer screening now, since ages forty-five to forty-nine fall under a grade B recommendation."
    },
    "answer": "D",
    "explanation": "The Task Force extended average-risk screening to age 45 with a grade B recommendation for ages 45 to 49 and a grade A for 50 to 75. Waiting until 50 reflects the earlier recommendation. Restricting screening to those with relatives or polyps confuses average-risk screening with the high-risk pathway. Screening only in symptomatic patients is also wrong, since symptoms call for diagnostic colonoscopy rather than screening.",
    "id": 21
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A 56-year-old average-risk woman refuses colonoscopy but will complete a home test. Which regimen best matches a recommended strategy with the correct interval?",
    "options": {
      "A": "Annual fecal immunochemical testing, with colonoscopy for any positive result.",
      "B": "Fecal immunochemical testing every five years, with repeat testing if the result is positive.",
      "C": "Rectal examination with a single stool sample every three years in the office.",
      "D": "Fecal immunochemical testing every ten years, since stool tests are as sensitive as colonoscopy."
    },
    "answer": "A",
    "explanation": "Annual FIT is an accepted strategy and a positive result requires colonoscopy. A five-year FIT interval would miss many lesions, since FIT depends on repeated testing for sensitivity. A stool sample collected during a rectal examination is not an acceptable screening test. A ten-year interval applies to colonoscopy, and stool tests are not equal to colonoscopy in sensitivity for advanced adenomas.",
    "id": 22
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A 52-year-old man's screening FIT is positive. He asks to repeat the test first, since he had hemorrhoids last week. What is the best response?",
    "options": {
      "A": "Repeat the FIT in one year, since hemorrhoidal bleeding likely explains the positive result.",
      "B": "Refer for colonoscopy, since a positive stool test requires diagnostic evaluation of the colon.",
      "C": "Order a CT colonography instead, since it avoids sedation and detects all polyps in the colon.",
      "D": "Treat the hemorrhoids first and perform sigmoidoscopy only if rectal bleeding persists after treatment."
    },
    "answer": "B",
    "explanation": "A positive screening stool test needs colonoscopy, ideally within about three months, and a negative repeat does not cancel it. Attributing the result to hemorrhoids without examining the colon is a recognized cause of missed cancers. CT colonography is not the standard follow-up and would still require colonoscopy for any polyp found. Sigmoidoscopy after treating hemorrhoids examines only the distal colon and misses proximal lesions.",
    "id": 23
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A 41-year-old man has never had colon screening. His father was diagnosed with colon cancer at age 52. What is the best screening plan?",
    "options": {
      "A": "Annual FIT beginning now, since his risk is not different from the general population.",
      "B": "Colonoscopy at age fifty and every ten years, matching the average-risk schedule.",
      "C": "Colonoscopy now and every five years, because a first-degree relative was diagnosed before sixty.",
      "D": "Sigmoidoscopy every five years from age fifty, combined with annual stool testing."
    },
    "answer": "C",
    "explanation": "A first-degree relative diagnosed before 60 places him in a higher-risk group that begins colonoscopy at 40, or 10 years before the relative's diagnosis if earlier, and repeats every 5 years. Annual FIT treats him as average risk. Waiting until fifty and a ten-year interval ignore the family history. Sigmoidoscopy combined with stool testing is an average-risk strategy and does not examine the proximal colon adequately.",
    "id": 24
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A 62-year-old man smoked 1.5 packs per day for 25 years and quit 8 years ago. He has no symptoms. What is the best recommendation for lung cancer screening?",
    "options": {
      "A": "Annual low-dose CT of the chest after a shared decision-making discussion.",
      "B": "Annual chest radiograph, because it is less costly and exposes him to less radiation.",
      "C": "No screening, because he quit smoking and no longer has an elevated risk.",
      "D": "Single low-dose CT at sixty-five, followed by imaging only if symptoms arise."
    },
    "answer": "A",
    "explanation": "He has 37.5 pack-years, is between 50 and 80, and quit within 15 years, so he meets USPSTF criteria for annual LDCT after a counseling visit. Chest radiography has not been shown to reduce lung cancer mortality and is not a screening test. Former smokers who quit within 15 years retain elevated risk. A single scan followed by symptom-driven imaging is not a recommended strategy because screening is annual.",
    "id": 25
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A baseline low-dose CT screening scan in a 60-year-old eligible man shows a 7 millimeter solid nodule, reported as Lung-RADS 3. What is the best next step?",
    "options": {
      "A": "Percutaneous needle biopsy of the nodule to establish a tissue diagnosis.",
      "B": "Return to annual screening in twelve months because the finding is benign appearing.",
      "C": "Immediate PET-CT scan followed by referral to a thoracic surgeon.",
      "D": "Repeat low-dose CT in six months to assess for growth."
    },
    "answer": "D",
    "explanation": "Lung-RADS 3 describes a probably benign finding, and the plan is repeat LDCT in 6 months because growth is the key discriminator. Biopsy is reserved for suspicious categories and exposes the patient to pneumothorax. Annual screening at twelve months applies to categories 1 and 2. PET-CT and surgical referral are for higher categories, and PET is also less reliable for nodules this small.",
    "id": 26
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A healthy, active 72-year-old man with no urinary symptoms asks for a PSA test because his friend was recently diagnosed with prostate cancer. What is the best response?",
    "options": {
      "A": "Order the test annually, since prostate cancer is most common in men his age.",
      "B": "Order a baseline test and repeat it every five years if the result is below four.",
      "C": "Recommend against routine PSA screening, since the Task Force found harms outweigh benefits at his age.",
      "D": "Substitute digital rectal examination, which is more reliable than PSA in older men."
    },
    "answer": "C",
    "explanation": "USPSTF gives PSA screening in men 70 and older a grade D, so routine screening should be discouraged, even though some societies allow an individual decision in men with long life expectancy. Annual testing is not supported, and prevalence of disease does not equal benefit from screening. A baseline and five-year schedule is still routine screening. The rectal examination has poor sensitivity and is not a substitute.",
    "id": 27
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A 61-year-old man taking finasteride for 18 months has a PSA of 2.6 ng/mL, which is unchanged from a value of 2.7 before he started the drug. What is the best interpretation?",
    "options": {
      "A": "Normal and reassuring, since the value is below the traditional cutoff of four.",
      "B": "Effectively elevated, since the value should be doubled, which warrants further evaluation.",
      "C": "Unreliable, because finasteride makes PSA interpretation useless and all screening should stop.",
      "D": "Consistent with benign prostatic enlargement, so no further evaluation or monitoring is needed."
    },
    "answer": "B",
    "explanation": "Finasteride lowers PSA by about half, so a value that failed to fall means the true level is probably double, near 5.2, and requires evaluation. Reading it against the cutoff of four without adjustment misses this. PSA still has value in men on these drugs when adjusted, so abandoning screening is wrong. Benign enlargement would be expected to fall with the drug and cannot explain a persistent value.",
    "id": 28
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A 19-year-old college student with fair skin and freckles tans indoors twice a month and asks whether she needs skin cancer screening. What is the best intervention?",
    "options": {
      "A": "Perform full-body dermoscopy every year, since screening reduces melanoma mortality in young adults.",
      "B": "Order total body photography with mole mapping to document every nevus at baseline for later comparison.",
      "C": "Reassure her that screening is unnecessary and that tanning beds are safer than sunlight.",
      "D": "Counsel her to avoid indoor tanning and use sun protection, a grade B recommendation."
    },
    "answer": "D",
    "explanation": "Counseling fair-skinned people aged 6 months to 24 years to minimize ultraviolet exposure is a grade B recommendation and addresses her main modifiable risk, indoor tanning. Annual dermoscopy is not supported by evidence of mortality benefit in the young. Mole mapping is not a primary care screening recommendation. Tanning beds are carcinogenic, so describing them as safer is false.",
    "id": 29
  },
  {
    "domain": "screening_prevention",
    "chapter": 3,
    "question": "A healthy 77-year-old woman with an estimated life expectancy beyond ten years has never had any colorectal cancer screening. What is the best advice?",
    "options": {
      "A": "Stop all screening now, because every guideline forbids colorectal screening after the age of seventy-five.",
      "B": "Offer screening selectively, since net benefit is small but largest in patients who were never screened.",
      "C": "Begin annual colonoscopy until age eighty-five, because older adults carry the highest rate of colorectal cancer.",
      "D": "Order a multitarget stool DNA test every year without discussing risks, benefits, or her preferences."
    },
    "answer": "B",
    "explanation": "For ages 76 to 85 the USPSTF gives a selective recommendation, weighing health status, prior screening, and preferences, with the greatest benefit in people who have never been screened. A blanket ban at 75 is incorrect, because the recommendation is individualized rather than prohibitive. Annual colonoscopy is never an indicated interval and adds procedural harm without added benefit. Annual stool DNA testing is not the recommended interval, and skipping a shared decision ignores the central point of the recommendation.",
    "id": 30
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 25-year-old man with a BMI of 23 has a blood pressure of 116/72. He has no family history of hypertension. According to the USPSTF, how often should his blood pressure be screened?",
    "options": {
      "A": "Every year, because all adults should have yearly measurement beginning at age eighteen onward.",
      "B": "Only when he develops symptoms or begins taking medications that raise his blood pressure.",
      "C": "Every three to five years, since he is under forty with normal pressure and low risk.",
      "D": "Every ten years, matching the interval used for cholesterol screening in healthy young adults."
    },
    "answer": "C",
    "explanation": "Adults 18 to 39 who have normal pressure and no risk factors can be screened every 3 to 5 years, while yearly measurement is for those 40 and older or at increased risk. Waiting for symptoms is inappropriate because hypertension is silent. A ten-year interval is not part of any blood pressure recommendation and confuses blood pressure with cholesterol.",
    "id": 31
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 45-year-old woman has office blood pressures of 146/92 and 150/94 at two visits and no symptoms or target organ damage. What is the best next step?",
    "options": {
      "A": "Obtain home or ambulatory blood pressure monitoring to confirm hypertension before starting treatment.",
      "B": "Begin a thiazide diuretic now, since two elevated office visits establish the diagnosis of hypertension in adults.",
      "C": "Order renin and aldosterone levels to look for a secondary cause immediately.",
      "D": "Repeat the office measurement in five years, since the readings were only mildly elevated."
    },
    "answer": "A",
    "explanation": "Guidelines advise confirming office hypertension with out-of-office measurement before treatment, because white-coat hypertension is common and carries a lower risk. Starting a drug on office readings alone risks treating a patient who does not need it. Secondary workup is for resistant hypertension or suggestive features. A five-year interval is far too long for readings in the hypertensive range.",
    "id": 32
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 52-year-old man who smokes has hypertension, an LDL cholesterol of 135 mg/dL, and a calculated 10-year cardiovascular risk of 12 percent. He has no history of cardiovascular disease. What is the best recommendation?",
    "options": {
      "A": "Recommend lifestyle changes alone, since statins are reserved for patients with established cardiovascular disease.",
      "B": "Order coronary calcium scoring in every case before deciding on any drug therapy at all.",
      "C": "Start a statin only if his LDL cholesterol exceeds one hundred ninety milligrams per deciliter or more.",
      "D": "Start a low-to-moderate-dose statin, since his risk factors and ten percent risk meet criteria."
    },
    "answer": "D",
    "explanation": "The Task Force gives a grade B to statin therapy in adults 40 to 75 with at least one risk factor and a 10-year risk of 10 percent or higher, and he has two risk factors and a risk of 12 percent. Lifestyle alone ignores the evidence for primary prevention. Calcium scoring is optional for borderline cases and not required here. A threshold of 190 mg/dL is for severe hypercholesterolemia, which is a separate pathway.",
    "id": 33
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 40-year-old man with a BMI of 31 and a first-degree relative with diabetes has an A1c of 6.1 percent on screening. What is the best management?",
    "options": {
      "A": "Diagnose type 2 diabetes and begin metformin, since the result is above normal.",
      "B": "Diagnose prediabetes, refer him to an intensive lifestyle program, and repeat testing yearly.",
      "C": "Reassure him that the value is normal and repeat testing in three years, with no lifestyle advice.",
      "D": "Order a fasting insulin level to define the degree of insulin resistance."
    },
    "answer": "B",
    "explanation": "An A1c of 5.7 to 6.4 percent defines prediabetes, and the recommended response is referral to an intensive lifestyle program with annual retesting. Diabetes requires an A1c of 6.5 percent or higher. A value of 6.1 is not normal, so a three-year interval is wrong. Fasting insulin testing is not part of diagnosis or management and does not change care.",
    "id": 34
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 50-year-old man has a fasting plasma glucose of 131 mg/dL and an A1c of 6.2 percent, both drawn from the same visit. He has no symptoms of hyperglycemia. What is the best next step?",
    "options": {
      "A": "Diagnose diabetes now, because one test exceeds the threshold for diagnosis in an asymptomatic adult.",
      "B": "Diagnose prediabetes only, because the A1c value is below the diabetes threshold.",
      "C": "Repeat the fasting plasma glucose, because the test above the threshold needs confirmation.",
      "D": "Order a random glucose level and diagnose diabetes if it exceeds one hundred forty."
    },
    "answer": "C",
    "explanation": "When two tests from the same sample disagree and he has no symptoms, the test above the diabetes threshold is repeated to confirm. Diagnosing on one result is permitted only when both are abnormal or hyperglycemia is unequivocal. Calling it prediabetes ignores the fasting glucose above 126. A random glucose must reach 200 with classic symptoms to establish diabetes, so 140 is not a threshold.",
    "id": 35
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 44-year-old woman with iron deficiency anemia and a hemoglobin of 8.9 g/dL is being screened for diabetes. Which approach is most appropriate?",
    "options": {
      "A": "Use fasting plasma glucose or an oral glucose tolerance test rather than relying on A1c.",
      "B": "Use A1c alone, since it is unaffected by red blood cell turnover, iron status, or hemoglobin variants.",
      "C": "Defer screening until the anemia is fully corrected and then use A1c only.",
      "D": "Use a urine glucose dipstick, which is sensitive enough to exclude diabetes."
    },
    "answer": "A",
    "explanation": "Iron deficiency anemia alters A1c, usually raising it, so plasma glucose testing is the more reliable approach. A1c is affected by red cell turnover and iron status, so reliance on it alone is wrong. Deferring screening is unnecessary when a glucose test is available. Urine dipsticks miss most diabetes because glycosuria appears only at high glucose levels.",
    "id": 36
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 68-year-old man with a 40 pack-year smoking history who quit 5 years ago has no abdominal symptoms. What is the best recommendation?",
    "options": {
      "A": "Annual abdominal ultrasonography until age eighty, because aneurysms grow continuously with age and may rupture without warning.",
      "B": "One-time abdominal aortic ultrasonography, since men sixty-five to seventy-five who ever smoked qualify.",
      "C": "Abdominal CT with contrast, since ultrasonography is insensitive for aortic disease.",
      "D": "No screening, because he has quit smoking and his aneurysm risk has returned to baseline."
    },
    "answer": "B",
    "explanation": "Men 65 to 75 who have ever smoked receive a one-time ultrasound under a grade B recommendation. Annual repeated screening is not recommended after a normal study. CT exposes the patient to radiation and contrast and is unnecessary because ultrasound is highly accurate for the infrarenal aorta. Former smokers keep an elevated aneurysm risk, so quitting does not exclude him.",
    "id": 37
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 66-year-old man with a 4.3 centimeter abdominal aortic aneurysm found on screening has no symptoms. What is the best follow-up plan?",
    "options": {
      "A": "Refer for surgical repair now because any aneurysm above four centimeters ruptures within a year.",
      "B": "Repeat ultrasonography in five years, since the aneurysm is smaller than five centimeters.",
      "C": "Discharge from surveillance, since screen-detected aneurysms smaller than five centimeters never grow.",
      "D": "Repeat ultrasonography every twelve months, with risk factor control and smoking abstinence."
    },
    "answer": "D",
    "explanation": "Aneurysms of 4.0 to 4.9 centimeters are imaged every 12 months, while repair is considered at 5.5 centimeters in men. Immediate repair for a 4.3 centimeter aneurysm exposes him to surgical risk with no benefit. A five-year interval applies to diameters of 2.5 to 2.9 centimeters. Small aneurysms often enlarge slowly and require continued monitoring.",
    "id": 38
  },
  {
    "domain": "screening_prevention",
    "chapter": 4,
    "question": "A 48-year-old woman with a BMI of 34 and no other chronic conditions asks about weight management. What is the best recommendation according to the USPSTF?",
    "options": {
      "A": "Offer or refer her to an intensive, multicomponent behavioral weight-loss program.",
      "B": "Prescribe a weight-loss drug before any lifestyle intervention, since behavioral programs rarely work.",
      "C": "Advise her to lose weight on her own and return only if complications develop.",
      "D": "Order a resting electrocardiogram and carotid ultrasound to stratify her cardiovascular risk."
    },
    "answer": "A",
    "explanation": "Adults with a BMI of 30 or higher are offered intensive, multicomponent behavioral interventions under a grade B recommendation. Starting drug therapy before lifestyle support is not the recommended sequence. Advice without support has little effect and wastes the opportunity. An electrocardiogram and carotid ultrasound are not recommended for asymptomatic adults and do not address her weight.",
    "id": 39
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A 34-year-old woman with one long-term partner and no injection drug use has never been tested for HIV. She asks whether she needs a test. What is the best recommendation?",
    "options": {
      "A": "No testing is needed because she reports no risk factors for HIV infection.",
      "B": "Offer a one-time fourth-generation HIV test, since adults fifteen to sixty-five are screened routinely.",
      "C": "Test her every year until age sixty-five, because cumulative lifetime exposure steadily raises HIV risk with age.",
      "D": "Test only if she develops a mononucleosis-like illness or has a new sexual partner."
    },
    "answer": "B",
    "explanation": "Routine screening applies to everyone 15 to 65 as a one-time test, regardless of reported risk, and repeating is based on new exposure. Skipping the test because of no stated risk relies on a history patients often cannot give accurately. Annual testing is for people at increased risk. Waiting for symptoms or a new partner delays diagnosis, since most infections are asymptomatic.",
    "id": 40
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A fourth-generation HIV antigen and antibody screening test is reactive in a 26-year-old man. What is the next step in the diagnostic algorithm?",
    "options": {
      "A": "Repeat the same screening test in six weeks and diagnose HIV only if again reactive.",
      "B": "Begin antiretroviral therapy immediately without further confirmation, since the screening test is highly specific.",
      "C": "Order a CD4 count and a viral load before any other confirmatory testing is performed.",
      "D": "Perform an HIV-1 and HIV-2 differentiation immunoassay, then HIV-1 RNA if results are discordant."
    },
    "answer": "D",
    "explanation": "The CDC algorithm confirms a reactive screen with an antibody differentiation assay and resolves negative or indeterminate results with an HIV-1 nucleic acid test, which also identifies acute infection. Repeating the same screen is not confirmation and delays diagnosis. Starting treatment before confirmation is inappropriate because false-positive screens occur. CD4 count and viral load are baseline staging tests used after the diagnosis is confirmed.",
    "id": 41
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A 29-year-old man who has sex with men had rectal chlamydia 3 months ago and reports condomless sex with new partners. He asks about HIV prevention. What is the best next step?",
    "options": {
      "A": "Confirm negative HIV status and kidney function, then offer oral or injectable PrEP.",
      "B": "Prescribe postexposure prophylaxis to take daily for the next month and then reassess.",
      "C": "Advise condoms alone, since prophylaxis is reserved for people with a partner who has HIV.",
      "D": "Start tenofovir alone, since a two-drug regimen has not shown benefit for prevention."
    },
    "answer": "A",
    "explanation": "A bacterial sexually transmitted infection in the past 6 months with condomless sex qualifies him for PrEP, after confirming HIV negative status and adequate renal function. Postexposure prophylaxis is for a single recent exposure, not ongoing risk. Counseling on condoms alone omits an effective option, and PrEP is not limited to serodiscordant partners. Tenofovir alone is not an approved PrEP regimen, which uses a combination.",
    "id": 42
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A 40-year-old man born in Vietnam has these results: HBsAg positive, total anti-HBc positive, IgM anti-HBc negative, and anti-HBs negative. What is the correct interpretation?",
    "options": {
      "A": "Immune because of prior vaccination, requiring no follow-up, repeat serology, or additional testing of household contacts.",
      "B": "Acute hepatitis B infection requiring supportive care and repeat testing in six weeks.",
      "C": "Chronic hepatitis B infection requiring HBV DNA, liver enzymes, and evaluation for treatment.",
      "D": "Immune because of past natural infection, with only a need for vaccination of contacts."
    },
    "answer": "C",
    "explanation": "Positive surface antigen with positive total core antibody, negative IgM core antibody, and negative surface antibody indicates chronic infection, which calls for HBV DNA, ALT, HBeAg, fibrosis assessment, and liver cancer surveillance planning. Vaccine immunity shows only surface antibody. Acute infection would show IgM core antibody. Immunity from past infection shows surface antibody with core antibody and a negative surface antigen.",
    "id": 43
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A 52-year-old man has a reactive hepatitis C antibody on routine screening. What is the next step?",
    "options": {
      "A": "Begin sofosbuvir and velpatasvir immediately, since the antibody confirms active infection.",
      "B": "Order a liver biopsy to stage fibrosis before any further blood testing.",
      "C": "Tell him the result is a false positive and repeat the antibody in one year.",
      "D": "Order HCV RNA testing to determine whether the infection is active."
    },
    "answer": "D",
    "explanation": "A reactive antibody shows exposure and not active infection, so a viral RNA test distinguishes ongoing infection from clearance. Treating on antibody alone could treat a patient who cleared the virus. Liver biopsy is not the first step, since noninvasive scores stage fibrosis after infection is confirmed. Calling it a false positive without RNA testing risks missing active disease.",
    "id": 44
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A healthy 22-year-old sexually active woman with a new partner asks about sexually transmitted infection screening. Which approach is most appropriate?",
    "options": {
      "A": "Cervical culture for gonorrhea only, repeated every five years while she remains sexually active.",
      "B": "Annual chlamydia and gonorrhea nucleic acid amplification testing using a vaginal swab.",
      "C": "Serologic testing for genital herpes in all sexually active women under twenty-five.",
      "D": "No testing unless she has discharge, pelvic pain, or a partner with symptoms."
    },
    "answer": "B",
    "explanation": "Sexually active women 24 and younger are screened yearly for chlamydia and gonorrhea with a nucleic acid amplification test, and a vaginal swab is the preferred specimen. Culture for gonorrhea alone misses chlamydia and is less sensitive. Herpes serology is not recommended in asymptomatic people because of poor predictive value. Waiting for symptoms defeats the purpose, since most infections are asymptomatic.",
    "id": 45
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A 25-year-old man has urethral gonorrhea confirmed by nucleic acid testing. He is not allergic to any drug. What is the recommended treatment?",
    "options": {
      "A": "Ceftriaxone 500 milligrams intramuscularly as a single dose.",
      "B": "Azithromycin 1 gram orally as a single dose without any additional drug.",
      "C": "Ciprofloxacin 500 milligrams orally as a single dose, since resistance is uncommon.",
      "D": "Doxycycline 100 milligrams twice daily for seven days as the only drug."
    },
    "answer": "A",
    "explanation": "The recommended therapy for uncomplicated gonorrhea is a single intramuscular dose of ceftriaxone, with doxycycline added only if chlamydia is not excluded. Azithromycin alone is no longer reliable because of resistance. Fluoroquinolones are no longer recommended because resistance is widespread. Doxycycline alone treats chlamydia and is not an effective gonorrhea regimen.",
    "id": 46
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A pregnant woman at her first prenatal visit has a reactive treponemal immunoassay and a nonreactive RPR. What is the best next step?",
    "options": {
      "A": "Treat for syphilis immediately with benzathine penicillin, since the first test was reactive.",
      "B": "Regard the result as a false positive and repeat the RPR at twenty-eight weeks.",
      "C": "Perform a second, different treponemal test such as TP-PA to resolve the discordance.",
      "D": "Obtain a lumbar puncture to exclude neurosyphilis before any further testing."
    },
    "answer": "C",
    "explanation": "In the reverse algorithm, a reactive treponemal test with a nonreactive nontreponemal test is resolved with a second treponemal test. Treating before resolution may overtreat a false positive, though treatment is given at once if the second test is positive. Waiting until 28 weeks leaves possible fetal infection unaddressed. A lumbar puncture is reserved for patients with neurologic, ocular, or otic findings.",
    "id": 47
  },
  {
    "domain": "screening_prevention",
    "chapter": 5,
    "question": "A 36-year-old man born in the Philippines has a positive interferon-gamma release assay, no cough, fever, or weight loss, and a normal chest radiograph. Which management is best?",
    "options": {
      "A": "Observe with annual chest radiographs, since he has no symptoms of active disease.",
      "B": "Start four-drug therapy for active tuberculosis until sputum cultures return negative results after two months.",
      "C": "Repeat the skin test in a week to confirm the positive blood test.",
      "D": "Treat latent infection with four months of daily rifampin or weekly isoniazid plus rifapentine."
    },
    "answer": "D",
    "explanation": "A positive test with no symptoms and a normal radiograph indicates latent infection, and short rifamycin-based regimens are preferred to prevent progression. Observation alone leaves a lifetime risk of reactivation. Four-drug therapy treats active disease and is unnecessary here. A repeat skin test adds nothing, since a positive blood test is already considered a positive result.",
    "id": 48
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 68-year-old man with COPD has never received a pneumococcal vaccine. He is not immunocompromised and has no cerebrospinal fluid leak. Which regimen best completes his pneumococcal vaccination?",
    "options": {
      "A": "One dose of the 23-valent polysaccharide vaccine given today and nothing further",
      "B": "Two doses of PCV13 given eight weeks apart, then one dose of PPSV23",
      "C": "One dose of PCV20 or PCV21 today, which completes the series",
      "D": "One dose of PCV15 today, then a booster of PCV15 five years later"
    },
    "answer": "C",
    "explanation": "A single dose of PCV20 or PCV21 is a complete pneumococcal series for an adult with no prior conjugate exposure. Giving only the polysaccharide vaccine leaves the patient without the primed memory response a conjugate vaccine produces, and it would be the wrong first vaccine. PCV13 is no longer used for adults and a two-dose schedule does not exist. PCV15 requires a follow-up polysaccharide dose at least a year later, not a repeat PCV15 dose.",
    "id": 49
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 26-year-old woman at 30 weeks of gestation has never received Tdap. Her last tetanus booster was four years ago. What is the best recommendation?",
    "options": {
      "A": "Give Tdap now, because it is recommended in every pregnancy between 27 and 36 weeks",
      "B": "Defer Tdap until delivery because her last tetanus booster was only four years ago",
      "C": "Give Td now and Tdap after delivery to avoid any fetal exposure to pertussis antigen",
      "D": "Check pertussis antibody titers and vaccinate only if the titer is undetectable"
    },
    "answer": "A",
    "explanation": "Tdap is recommended during each pregnancy at 27 to 36 weeks regardless of the interval since a previous tetanus booster, because the goal is passive transfer of pertussis antibody to the newborn. Waiting until delivery leaves the infant unprotected during the highest-risk early weeks. Td lacks the pertussis component and gives the infant nothing against whooping cough. Titers are not used to guide this decision and no validated protective level exists for clinical use.",
    "id": 50
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 45-year-old healthy man steps on a rusty nail while gardening. He received a full childhood tetanus series and his last booster was seven years ago. The wound is a deep puncture. What should he receive?",
    "options": {
      "A": "Tetanus immune globulin only, because the wound is contaminated, deep, and carries a high risk of infection",
      "B": "No treatment, because his last booster was within the past ten years",
      "C": "A three-dose primary series because the puncture wound is considered high risk for tetanus spores",
      "D": "A tetanus-containing booster only, with no immune globulin, since he has completed his series"
    },
    "answer": "D",
    "explanation": "For a dirty or puncture wound the booster threshold is five years, and he is past it, so he needs a tetanus-containing vaccine. Because he has had three or more doses, immune globulin is not needed. Immune globulin alone would leave him without a booster. Doing nothing applies the ten-year clean-wound rule to a wound that does not qualify. A full primary series is reserved for people with unknown history or fewer than three doses.",
    "id": 51
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 52-year-old woman who had shingles last year asks about the recombinant zoster vaccine. She has never received any zoster vaccine. What should you advise?",
    "options": {
      "A": "She is protected for life after one dose and does not need any further doses of the vaccine",
      "B": "She should receive two doses of the recombinant vaccine, two to six months apart",
      "C": "She should wait until age 65 because she is not yet in the eligible group for vaccination",
      "D": "She should receive one dose now and a booster every five years"
    },
    "answer": "B",
    "explanation": "The recombinant vaccine is recommended for all adults 50 and older as two doses regardless of prior shingles or prior live vaccine, once the acute rash has resolved. Natural infection does not guarantee lasting protection against reactivation. Eligibility starts at 50, not 65. The vaccine has no scheduled five-year booster, and a single dose gives much weaker protection than the complete series.",
    "id": 52
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 31-year-old woman is found to be nonimmune to rubella at her first prenatal visit at 10 weeks. Which plan is correct?",
    "options": {
      "A": "Give MMR now, because the risk of congenital rubella outweighs the theoretical vaccine risk",
      "B": "Give MMR at 28 weeks, when the fetus is no longer susceptible to teratogenic effects",
      "C": "Give immune globulin every trimester to prevent maternal rubella infection throughout pregnancy",
      "D": "Give MMR after delivery before discharge, and counsel her to avoid pregnancy for four weeks"
    },
    "answer": "D",
    "explanation": "Live vaccines are not given during pregnancy, so the standard plan is to vaccinate after delivery, and breastfeeding does not interfere. Vaccinating now exposes the fetus to a live virus, and the theoretical risk is the reason for the rule. Waiting until the late second trimester still violates the same rule. Repeated immune globulin is not an effective or accepted strategy for preventing rubella in a nonimmune pregnant patient.",
    "id": 53
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 62-year-old man with cirrhosis from alcohol-related liver disease has never been vaccinated against hepatitis B. He has no other risk factors. What is the best approach?",
    "options": {
      "A": "Offer hepatitis B vaccine because chronic liver disease is a listed risk factor in this age group",
      "B": "Withhold vaccine because adults over 60 are not eligible under any circumstances, including liver disease",
      "C": "Test for hepatitis B surface antigen only and vaccinate if the result is positive",
      "D": "Give hepatitis B immune globulin instead, since the vaccine response is too poor"
    },
    "answer": "A",
    "explanation": "Adults 60 and older with risk factors, including chronic liver disease, should be vaccinated against hepatitis B. Age alone is not a barrier. Vaccinating only antigen-positive patients makes no sense, because those patients are already infected. Immune globulin is passive, short-lived, and reserved for postexposure situations, not routine prevention.",
    "id": 54
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 29-year-old nurse is starting a job at a hospital. She has no vaccine records and cannot recall having chickenpox. She is not pregnant. What is the most appropriate next step?",
    "options": {
      "A": "Give a single dose of varicella vaccine and consider her fully immune afterward without checking serology",
      "B": "Give two doses of varicella vaccine four to eight weeks apart, or check serology first",
      "C": "Skip testing and vaccination, since she was born in the United States",
      "D": "Give varicella immune globulin before every shift during her first year of work"
    },
    "answer": "B",
    "explanation": "Health care personnel without evidence of immunity need two documented doses four to eight weeks apart, and serology first is an acceptable alternative. A single dose leaves her incompletely vaccinated. The birth-year shortcut does not apply to health care personnel, so being born in the country is not enough. Immune globulin is only for postexposure situations in high-risk patients, not routine prevention.",
    "id": 55
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 70-year-old man with heart failure and diabetes asks whether he needs the RSV vaccine. He has never had one. What do you recommend?",
    "options": {
      "A": "No vaccine, because RSV is only a pediatric concern and does not affect older adults",
      "B": "Two doses, three months apart, to build durable protection through the first season",
      "C": "A single dose now, preferably before the respiratory season starts",
      "D": "A yearly dose every fall, matched to the circulating strain"
    },
    "answer": "C",
    "explanation": "Adults 50 to 74 with chronic heart disease or diabetes complications are in the increased-risk group and should receive a single lifetime dose, ideally in late summer or early fall. RSV causes substantial hospitalization in older adults, so it is not only a childhood problem. The vaccine is not a two-dose series, and it is not an annual vaccine in the current recommendation.",
    "id": 56
  },
  {
    "domain": "screening_prevention",
    "chapter": 6,
    "question": "A 24-year-old man with sickle cell disease and functional asplenia presents for routine care. Which vaccine plan is best?",
    "options": {
      "A": "Annual influenza only, as other vaccines are optional for his age",
      "B": "Pneumococcal conjugate vaccine only, because meningococcal infection is rare and the other vaccines are not routinely recommended",
      "C": "Live attenuated influenza vaccine in the fall to avoid injection site reactions",
      "D": "Pneumococcal, meningococcal ACWY and B, Hib, and annual influenza vaccines on the appropriate schedules"
    },
    "answer": "D",
    "explanation": "Functional asplenia carries a high risk of overwhelming infection with encapsulated organisms, so he needs pneumococcal, meningococcal (ACWY with a booster every five years, plus the serogroup B vaccine), and Haemophilus influenzae type b vaccines in addition to annual inactivated influenza vaccine. Limiting him to influenza or to pneumococcal vaccine leaves major gaps. The live intranasal vaccine is avoided in asplenia.",
    "id": 57
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A 4-week-old exclusively breastfed infant was born at term. The mother asks whether any supplements are needed. What should you recommend?",
    "options": {
      "A": "Iron drops starting today, since breast milk is uniformly low in iron and the infant is exclusively breastfed",
      "B": "Vitamin D 400 IU daily, and iron starting at four months if still exclusively breastfed",
      "C": "Vitamin K 1 mg by mouth weekly until solid foods begin",
      "D": "No supplements, because breast milk provides all nutrients for the first year"
    },
    "answer": "B",
    "explanation": "Breast milk is low in vitamin D, so daily supplementation is advised from the first days of life, and exclusively breastfed infants need iron at 1 mg/kg per day beginning at four months. Starting iron at four weeks is too early and not recommended. Vitamin K is given once by injection at birth, not weekly by mouth. Breast milk does not meet vitamin D needs, so the claim of complete nutrition is wrong.",
    "id": 58
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A newborn is screened with pulse oximetry at 26 hours of age. The right hand reads 97 percent and the foot reads 92 percent. The repeat measurement one hour later is similar. What is the best next step?",
    "options": {
      "A": "Pass the screen because the hand reading alone is above the 95 percent cutoff for adequate saturation",
      "B": "Repeat the screen at the two-week visit and refer only if still abnormal",
      "C": "Obtain an echocardiogram only if the infant later develops an audible murmur",
      "D": "Repeat once more and, if the difference remains over 3 percent, obtain echocardiography"
    },
    "answer": "D",
    "explanation": "A hand-to-foot difference greater than 3 percent on three measurements separated by an hour is a failed screen even if one reading is above 95 percent, and the response is echocardiography. Passing based on the hand alone ignores the purpose of the two-site comparison. Waiting two weeks delays diagnosis of a possibly duct-dependent lesion. Murmur absence does not exclude critical heart disease, so waiting for one is wrong.",
    "id": 59
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A 12-month-old girl is healthy and has received all vaccines on schedule so far. Which vaccines are due at this visit?",
    "options": {
      "A": "MMR, varicella, hepatitis A, and the booster dose of pneumococcal conjugate vaccine",
      "B": "DTaP, inactivated poliovirus, and rotavirus vaccine, given as the fourth dose of each series",
      "C": "Tdap and MenACWY, given together with the first dose of HPV vaccine",
      "D": "Influenza vaccine alone, because all other vaccines are deferred until the 18 month visit"
    },
    "answer": "A",
    "explanation": "At 12 months the live MMR and varicella vaccines begin, hepatitis A starts at 12 to 23 months, and the pneumococcal booster is due at 12 to 15 months, along with Hib. DTaP is due at 15 to 18 months and rotavirus cannot be started this late. Tdap, MenACWY, and HPV belong to the 11 to 12 year visit. Influenza vaccine is recommended yearly from six months but is not the only vaccine due.",
    "id": 60
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A mother brings her 9-month-old for a routine visit. At the visit, you administer a standardized developmental screen. Which schedule for general developmental screening is recommended by the AAP?",
    "options": {
      "A": "Only at visits where a parent raises a specific concern about development",
      "B": "Yearly at every well visit from birth through the fifth birthday",
      "C": "At 12 and 24 months only, matched to the autism screening schedule",
      "D": "At 9, 18, and 30 months, plus any visit where a concern arises"
    },
    "answer": "D",
    "explanation": "Formal standardized general developmental screening is scheduled at 9, 18, and 30 months, and any parental or clinician concern triggers screening at other visits. Relying only on parental concern misses many delayed children. Screening at every visit is not the recommended schedule, since surveillance fills the gaps. The 12 and 24 month timing is wrong, because autism screening alone is done at 18 and 24 months.",
    "id": 61
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A 15-year-old girl is sexually active and comes in for a sports physical. She asks that her parents not be told about her visit. Which screening is most appropriate?",
    "options": {
      "A": "Chlamydia and gonorrhea nucleic acid amplification testing on a self-collected vaginal swab, offered confidentially",
      "B": "A Papanicolaou test today, because she is sexually active and cervical cancer screening begins at first intercourse",
      "C": "A bimanual pelvic examination to look for cervical abnormalities and ovarian masses",
      "D": "Hepatitis C antibody screening only, since it applies to all adolescents"
    },
    "answer": "A",
    "explanation": "Sexually active females aged 24 and younger are screened for chlamydia and gonorrhea, and the test can be a self-collected vaginal swab. Cervical cytology begins at 21 regardless of sexual activity. A pelvic examination is not needed to collect the specimen and is not a screening test. Hepatitis C screening is not a routine adolescent screen.",
    "id": 62
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A 16-year-old boy screens positive on the CRAFFT questionnaire with a score of 3. He admits to vaping and cannabis use. What is the best next step?",
    "options": {
      "A": "Report him to his school administrators, because substance use must be disclosed",
      "B": "Prescribe naltrexone to reduce his cravings for cannabis and nicotine",
      "C": "Perform a brief intervention and arrange follow-up or referral based on severity",
      "D": "Reassure him that experimentation is common and repeat the screen in one year"
    },
    "answer": "C",
    "explanation": "A score of two or more is a positive screen that calls for assessment of severity and a brief intervention, with referral to treatment if use is heavy or impairing. Reporting to the school violates confidentiality without a safety indication. Naltrexone is not a treatment for cannabis use. Waiting a year delays help during a period of rapid brain development.",
    "id": 63
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A 3-year-old child fails a photoscreening test with a significant refractive difference between the eyes. What is the most important reason to refer promptly?",
    "options": {
      "A": "To prescribe glasses promptly so that his appearance improves in photographs",
      "B": "To exclude retinoblastoma, which commonly presents as a refractive difference between eyes",
      "C": "To treat amblyopia while the developing visual system is still plastic",
      "D": "To measure intraocular pressure because congenital glaucoma often follows this finding"
    },
    "answer": "C",
    "explanation": "Anisometropia is a major cause of amblyopia, and treatment is most effective in early childhood while the visual cortex remains plastic. Cosmetic improvement is not the goal. Retinoblastoma presents with leukocoria or an abnormal red reflex, not an isolated refractive difference. Glaucoma is uncommon at this age and is not what the screening test targets.",
    "id": 64
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A 14-year-old with a body mass index at the 98th percentile has a blood pressure of 134/84 mmHg on three separate visits. How is this classified?",
    "options": {
      "A": "Normal, because adolescents normally have higher pressures than adults",
      "B": "Elevated blood pressure, which requires lifestyle change and recheck in six months",
      "C": "Stage 2 hypertension, which requires immediate medication and specialist referral for every adolescent affected",
      "D": "Stage 1 hypertension, which is confirmed on repeated measurements across separate visits"
    },
    "answer": "D",
    "explanation": "For adolescents 13 and older, stage 1 hypertension is 130 to 139 systolic or 80 to 89 diastolic on repeated measurements. Elevated blood pressure is 120 to 129 with diastolic below 80, which does not fit this reading. Stage 2 begins at 140/90. Calling the readings normal ignores that the cutoffs for adolescents now match adult thresholds.",
    "id": 65
  },
  {
    "domain": "screening_prevention",
    "chapter": 7,
    "question": "A 7-month-old has missed her six-month vaccines because of a move. She has had two doses of DTaP, Hib, pneumococcal conjugate, and polio vaccine, and one dose of hepatitis B. What should be done?",
    "options": {
      "A": "Restart every series from the beginning, since the schedule was interrupted",
      "B": "Continue each series with the next due dose and give all due vaccines today",
      "C": "Wait until the routine nine month visit and then resume each series in order",
      "D": "Give MMR early today as the first step in catching up on missed immunizations"
    },
    "answer": "B",
    "explanation": "Series are never restarted, and catch-up uses the minimum intervals, so all age-appropriate due doses are given at once. Waiting prolongs the period of susceptibility. MMR is not recommended before 12 months except for international travel or outbreaks, and early doses do not count. Restarting wastes doses and adds injections.",
    "id": 66
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A 28-year-old woman plans pregnancy. Her first child had spina bifida. She takes no medications. What folic acid regimen do you recommend?",
    "options": {
      "A": "0.4 mg daily starting at the time of the first positive pregnancy test, continued through delivery",
      "B": "0.8 mg daily during the second and third trimesters only",
      "C": "1 mg daily for three months after conception to protect the heart",
      "D": "4 mg daily starting at least one month before conception through the first trimester"
    },
    "answer": "D",
    "explanation": "A previous neural tube defect raises recurrence risk, so a higher daily dose of 4 mg is advised, beginning a month before conception and continuing through the first trimester. The standard 0.4 mg dose started after a positive test is too low and too late, since the neural tube closes by about six weeks. Later dosing misses the window entirely. Folic acid does not protect the heart in the manner described.",
    "id": 67
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A healthy 30-year-old woman at 9 weeks of gestation presents for her first prenatal visit. Which infectious disease screening should be offered to all pregnant women at this visit?",
    "options": {
      "A": "Toxoplasma, cytomegalovirus, and parvovirus B19 antibody testing on every patient",
      "B": "Hepatitis B surface antigen, HIV, and syphilis serology",
      "C": "Herpes simplex virus serology and Zika virus polymerase chain reaction testing",
      "D": "Tuberculin skin testing and Lyme disease serology for all patients"
    },
    "answer": "B",
    "explanation": "Hepatitis B surface antigen, HIV, and syphilis are universally recommended at the first visit because treatment or prophylaxis reduces transmission to the infant. Routine testing for toxoplasma, cytomegalovirus, and parvovirus is not recommended in asymptomatic women. Herpes serology and Zika testing are not universal screens. Tuberculosis testing is risk-based and Lyme serology is not part of routine prenatal care.",
    "id": 68
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A pregnant woman at 26 weeks undergoes a one-step 75-gram oral glucose tolerance test. Which single result establishes the diagnosis of gestational diabetes?",
    "options": {
      "A": "Fasting glucose of 88 mg/dL, which is within the normal range for pregnancy",
      "B": "One-hour glucose of 170 mg/dL, which is just below the diagnostic threshold",
      "C": "Fasting glucose of 94 mg/dL, which exceeds the diagnostic fasting threshold",
      "D": "Two-hour glucose of 140 mg/dL, which is just below the diagnostic threshold"
    },
    "answer": "C",
    "explanation": "In the one-step test a single value at or above the threshold is diagnostic: fasting 92, one hour 180, or two hours 153 mg/dL. A fasting value of 94 exceeds the fasting cutoff. The other fasting value is below the threshold, as are the one-hour and two-hour values given, so none of them meets the criteria alone.",
    "id": 69
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A 27-year-old Rh-negative woman at 28 weeks has a negative antibody screen. Her partner is Rh positive. What is the best management?",
    "options": {
      "A": "Give 300 micrograms now and again within 72 hours after delivery if the infant is Rh positive",
      "B": "Give Rh immune globulin only after delivery, because earlier dosing during pregnancy is unnecessary",
      "C": "Repeat the antibody screen at 36 weeks and treat only if it becomes positive",
      "D": "Give Rh immune globulin monthly until delivery to keep antibody levels suppressed"
    },
    "answer": "A",
    "explanation": "Rh immune globulin is given at 28 weeks to prevent sensitization from silent fetomaternal hemorrhage in the third trimester, and again after delivery if the newborn is Rh positive. Giving it only after delivery misses the antenatal risk window. Waiting for a positive screen means sensitization has already occurred, and immune globulin no longer prevents it. Monthly dosing is not recommended.",
    "id": 70
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A 33-year-old woman with chronic hypertension at 11 weeks of gestation takes labetalol. What additional preventive therapy reduces her risk of preeclampsia?",
    "options": {
      "A": "Calcium carbonate 500 mg daily in place of aspirin throughout the pregnancy",
      "B": "Aspirin 81 mg daily, started by 16 weeks and continued until delivery",
      "C": "Vitamin C and vitamin E supplements taken daily throughout the pregnancy",
      "D": "Low-molecular-weight heparin given daily during the third trimester only"
    },
    "answer": "B",
    "explanation": "Chronic hypertension is a high-risk factor, and low-dose aspirin started between 12 and 28 weeks, ideally before 16, reduces preeclampsia. Calcium is helpful in populations with low dietary calcium but is not a replacement for aspirin. Vitamin C and vitamin E did not prevent preeclampsia in trials and may be harmful. Heparin has not been shown to prevent preeclampsia in this setting.",
    "id": 71
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A 31-year-old woman at 37 weeks has a positive rectovaginal swab for group B streptococcus and no drug allergies. She presents in labor. What is the appropriate intrapartum management?",
    "options": {
      "A": "Intravenous penicillin G at the onset of labor, continued every four hours until delivery",
      "B": "Oral amoxicillin for seven days after delivery of the infant",
      "C": "No antibiotics unless she develops a fever above 100.4 degrees Fahrenheit during labor or after rupture",
      "D": "Intravenous clindamycin as first-line therapy, given as a single dose before the onset of labor"
    },
    "answer": "A",
    "explanation": "Penicillin G given intravenously during labor is the standard prophylaxis for a positive culture and reduces early-onset neonatal infection, with doses repeated until delivery. Oral treatment after delivery misses the purpose, which is protecting the infant during passage through the birth canal. Waiting for fever ignores the indication already present. Clindamycin is reserved for high-risk penicillin allergy with a susceptible isolate and is not given as a single dose.",
    "id": 72
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A 38-year-old woman at 12 weeks receives a cell-free DNA result positive for trisomy 21. What is the best next step?",
    "options": {
      "A": "Recommend termination based on the highly accurate screening result, without any confirmatory diagnostic testing",
      "B": "Repeat the cell-free DNA test in two weeks to confirm the finding before any further decisions",
      "C": "Order a quadruple screen at 16 weeks to resolve the discrepancy",
      "D": "Provide genetic counseling and offer chorionic villus sampling or amniocentesis for diagnosis"
    },
    "answer": "D",
    "explanation": "Cell-free DNA is a screening test with a possibility of false positives, so a positive result is confirmed with a diagnostic procedure after counseling. Acting on the screen alone could lead to an irreversible decision based on an incorrect result. Repeating the same test does not provide a diagnosis. A serum screen is less sensitive and cannot refute a positive cell-free DNA result.",
    "id": 73
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A 29-year-old woman at her 6-week postpartum visit has an Edinburgh Postnatal Depression Scale score of 15. She is breastfeeding. What is the best next step?",
    "options": {
      "A": "Reassure her that this is postpartum blues and recheck in one month, since symptoms usually resolve spontaneously",
      "B": "Stop breastfeeding immediately so that medication can be started safely",
      "C": "Perform a diagnostic assessment including suicide risk and offer psychotherapy or an SSRI such as sertraline",
      "D": "Order a thyroid stimulating hormone only, and treat with levothyroxine if elevated"
    },
    "answer": "C",
    "explanation": "A score of 15 is a positive screen that requires a clinical assessment for depression and self-harm, followed by treatment with psychotherapy, medication, or both. Sertraline has low levels in breast milk and is acceptable during breastfeeding. Baby blues resolve within two weeks, so persistence at six weeks suggests depression. Weaning is not required for treatment. Thyroid testing is reasonable but should not replace direct assessment and treatment.",
    "id": 74
  },
  {
    "domain": "screening_prevention",
    "chapter": 8,
    "question": "A 24-year-old woman at 10 weeks has no symptoms. A routine urine culture grows 100,000 colony-forming units per milliliter of Escherichia coli. What should you do?",
    "options": {
      "A": "Observe and repeat the culture in four weeks without giving any treatment to the pregnant patient",
      "B": "Treat with a pregnancy-safe antibiotic such as cephalexin for five to seven days and recheck",
      "C": "Treat only if she later develops dysuria, frequency, or fever, since bacteriuria without symptoms is harmless",
      "D": "Prescribe doxycycline for 10 days because it covers resistant organisms"
    },
    "answer": "B",
    "explanation": "Asymptomatic bacteriuria in pregnancy is treated because it can progress to pyelonephritis and is associated with preterm birth. A cephalosporin for five to seven days is appropriate, followed by a repeat culture. Observation or symptom-triggered treatment leaves her at high risk. Doxycycline is generally avoided in pregnancy because of effects on fetal bone and teeth.",
    "id": 75
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A 74-year-old woman has fallen twice in six months. She takes zolpidem, amitriptyline, and doxazosin, and her blood pressure falls 24 mmHg systolic on standing. What is the best next step?",
    "options": {
      "A": "Reduce sedating and orthostasis-causing drugs, then refer for balance and strength exercise",
      "B": "Start vitamin D 2,000 units daily plus calcium supplements to reduce her risk of further falls",
      "C": "Order a computed tomography scan of the head to exclude a subdural hematoma",
      "D": "Prescribe hip protectors and advise her to limit activity outside the home"
    },
    "answer": "A",
    "explanation": "Her falls are best explained by sedating drugs and orthostatic hypotension, so medication reduction plus exercise-based therapy offers the greatest benefit. Vitamin D does not prevent falls in people who are not deficient and is not recommended for that purpose. Head imaging is not routinely needed without head trauma or neurologic signs. Hip protectors lack benefit in community-dwelling adults, and limiting activity accelerates weakness.",
    "id": 76
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A healthy 67-year-old woman has never had bone density testing. She has no fractures, takes no medications, and has no family history of hip fracture. What is the best recommendation?",
    "options": {
      "A": "Measure serum 25-hydroxyvitamin D and start therapy if the level is below 30 ng/mL",
      "B": "Start alendronate empirically because of her age and postmenopausal status",
      "C": "Order dual-energy x-ray absorptiometry of the hip and lumbar spine now",
      "D": "Defer bone density testing until age 75 unless she sustains a fracture"
    },
    "answer": "C",
    "explanation": "The USPSTF recommends bone density testing for all women 65 and older, and DXA of the hip and spine is the standard test. A vitamin D level does not diagnose osteoporosis. Treatment starts after testing shows osteoporosis or a high fracture risk, not by age alone. Waiting until 75 delays detection during the years when treatment can prevent the first fracture.",
    "id": 77
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A 68-year-old woman has a femoral neck T-score of -2.0. Her FRAX 10-year probability of hip fracture is 4.2 percent. What is the best next step?",
    "options": {
      "A": "Reassure her completely, advise no medication, and plan to repeat bone density testing in about 10 years",
      "B": "Recommend drug treatment, starting with an oral bisphosphonate after correcting calcium and vitamin D",
      "C": "Begin teriparatide right away because her fracture risk is considered very high",
      "D": "Obtain vertebral imaging only and withhold treatment until a fracture is actually found"
    },
    "answer": "B",
    "explanation": "In osteopenia, treatment is recommended when the FRAX hip fracture probability is 3 percent or more or major osteoporotic fracture probability is 20 percent or more, and an oral bisphosphonate is the usual first agent. Reassurance ignores her estimated risk. Anabolic therapy is reserved for very high risk such as multiple vertebral fractures. Waiting for a fracture defeats the purpose of fracture prevention.",
    "id": 78
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A 76-year-old man has a Montreal Cognitive Assessment score of 21 out of 30 and trouble paying bills. He takes diphenhydramine nightly. Which next step is most appropriate?",
    "options": {
      "A": "Start donepezil immediately and schedule a follow-up visit in one year",
      "B": "Reassure him that these scores are normal for his age and education level, with no further testing",
      "C": "Order an amyloid PET scan before any other part of the evaluation",
      "D": "Stop diphenhydramine, check B12 and thyroid, screen for depression, and obtain imaging"
    },
    "answer": "D",
    "explanation": "A positive screen leads to a diagnostic evaluation, with attention to reversible contributors such as anticholinergic drugs, B12 deficiency, thyroid disease, depression, and sensory loss, plus structural imaging. Starting a cholinesterase inhibitor before that workup is premature. A score of 21 is abnormal and impaired function raises the concern. Amyloid imaging is a specialized test and does not replace the basic workup.",
    "id": 79
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A 66-year-old woman had two consecutive negative cervical cotests, the most recent three years ago, and has no history of cervical precancer. What do you advise?",
    "options": {
      "A": "Repeat cytology every year until she reaches the age of seventy, regardless of her prior results",
      "B": "Perform colposcopy to confirm that no cervical lesion has been missed",
      "C": "Discontinue cervical cancer screening, since she meets criteria for adequate prior screening",
      "D": "Switch to HPV testing alone every year because she is now older"
    },
    "answer": "C",
    "explanation": "Screening may stop at 65 after two consecutive negative cotests within 10 years, with the most recent within five years, and no history of CIN2 or higher. Continuing yearly cytology adds harm without benefit. Colposcopy is for abnormal results. Annual HPV testing is not an accepted screening interval for any age.",
    "id": 80
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A 67-year-old man with a 40 pack-year smoking history quit at 60. He has never had an abdominal aortic aneurysm screening test. What is the best recommendation?",
    "options": {
      "A": "Abdominal radiograph to look for calcification of the aortic wall",
      "B": "Annual computed tomography angiography of the abdomen with contrast every year",
      "C": "Palpation of the abdomen at annual visits only, without any imaging study",
      "D": "One-time screening abdominal ultrasonography, with no repeat if the aorta is normal"
    },
    "answer": "D",
    "explanation": "Men 65 to 75 who have ever smoked should have a single screening abdominal ultrasound, which is accurate and avoids radiation. Radiographs are insensitive. Annual angiography exposes him to radiation and contrast for no proven gain. Physical examination alone misses most aneurysms, particularly in patients with obesity.",
    "id": 81
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A healthy, active 76-year-old man had a normal colonoscopy 10 years ago and asks whether he should be screened again. What is the best approach?",
    "options": {
      "A": "Discuss an individualized decision, since screening from 76 to 85 is selective",
      "B": "Stop all colorectal screening, since the USPSTF no longer recommends it after age 75",
      "C": "Perform an annual digital rectal examination only, with no stool or endoscopic testing",
      "D": "Order colonoscopy at once, because every patient needs a repeat examination at age 76"
    },
    "answer": "A",
    "explanation": "For ages 76 to 85 the USPSTF gives a grade C, meaning screening is selectively offered, with more benefit for healthy patients who have never been screened or have a long life expectancy. A flat stop at 75 misstates the recommendation, which continues to 85 selectively. A digital rectal examination is not an acceptable screening test. Mandatory colonoscopy ignores the shared decision.",
    "id": 82
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A 79-year-old woman has a 50 pack-year smoking history and quit smoking 18 years ago. She is otherwise healthy. Does she qualify for lung cancer screening with low-dose CT?",
    "options": {
      "A": "Yes, annual low-dose CT until age 85 because she is healthy",
      "B": "No, because she quit more than 15 years ago",
      "C": "Yes, but only with a chest radiograph rather than CT",
      "D": "Yes, a single low-dose CT now, followed by observation"
    },
    "answer": "B",
    "explanation": "Lung screening is for adults 50 to 80 with a 20 pack-year history who currently smoke or quit within the past 15 years, and she is beyond that window. Continuing to 85 exceeds the age limit. Chest radiography has not been shown to reduce lung cancer mortality. A single scan outside the criteria exposes her to radiation and false positives without a proven benefit.",
    "id": 83
  },
  {
    "domain": "screening_prevention",
    "chapter": 9,
    "question": "A 73-year-old man reports difficulty understanding speech in noisy rooms. Whisper testing is abnormal and otoscopy is normal. Which statement about treatment is correct?",
    "options": {
      "A": "Hearing aids are available only with a prescription after a medical examination",
      "B": "Hearing aids must be fitted by a licensed audiologist in every single case",
      "C": "Over-the-counter hearing aids are available for adults with perceived mild to moderate loss",
      "D": "Hearing loss in older adults does not respond to any form of amplification"
    },
    "answer": "C",
    "explanation": "Since 2022 the FDA permits over-the-counter hearing aids for adults with perceived mild to moderate loss without a prescription or professional fitting. A requirement for prescription and examination applies to more severe loss or other concerns. Professional fitting is advisable for severe loss but is not mandatory. Amplification helps most patients with age-related hearing loss.",
    "id": 84
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 45-year-old man scores 4 on the PHQ-2 at his annual visit. He has no history of mental illness. What is the best next step?",
    "options": {
      "A": "Start sertraline 50 mg daily and schedule a follow-up visit in six months",
      "B": "Administer the PHQ-9 and perform a clinical interview including suicide risk assessment",
      "C": "Refer directly to psychiatry for a diagnostic evaluation without asking further questions",
      "D": "Reassure him that most mood changes resolve on their own within a month"
    },
    "answer": "B",
    "explanation": "A PHQ-2 score of 3 or more is positive, and the next step is the PHQ-9 and a clinical interview, including a safety assessment, to establish whether criteria for depression are met. Starting a drug on a two-item screen alone skips the diagnosis. Direct psychiatric referral is not needed for most patients with a positive screen. Reassurance ignores a positive result and loses the chance to treat.",
    "id": 85
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 40-year-old man drinks beer three nights a week. His AUDIT-C score is 4. What is the best next step?",
    "options": {
      "A": "Recognize a positive screen, deliver brief counseling, and ask about consequences",
      "B": "Consider the screen negative, because the score is below the usual cutoff for men",
      "C": "Prescribe naltrexone 50 mg daily, since the score alone confirms alcohol use disorder",
      "D": "Refer him to inpatient medical detoxification because of his high risk of seizures"
    },
    "answer": "A",
    "explanation": "An AUDIT-C of 4 or more is positive in men and calls for follow-up questions and brief counseling. Calling it negative misreads the cutoff. A screening score alone does not diagnose a use disorder, so medication is premature. Inpatient detoxification is for patients with heavy daily use, prior withdrawal seizures, or delirium tremens, and nothing in his history suggests that.",
    "id": 86
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 16-year-old boy answers yes to the Ask Suicide-Screening Questions acuity item, saying he is having thoughts of killing himself right now. What is the best next step?",
    "options": {
      "A": "Give him a crisis hotline number and schedule a visit in one month",
      "B": "Ask him to sign a no-suicide contract and send him home with his parents, then call him tomorrow",
      "C": "Prescribe an SSRI and recheck him in two weeks to measure response",
      "D": "Keep him under continuous observation and arrange an urgent emergency mental health evaluation"
    },
    "answer": "D",
    "explanation": "A yes to the acuity item is an acute positive screen that requires immediate safety monitoring and emergency psychiatric evaluation. A hotline and a delayed visit are inadequate for imminent risk. Contracts do not prevent suicide and are not a substitute for assessment. Starting medication and waiting two weeks leaves a high-risk patient without protection and ignores the need for lethal means counseling.",
    "id": 87
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 27-year-old woman attends her annual visit with her husband in the room. She has several bruises on her upper arms and appears anxious. What is the best approach?",
    "options": {
      "A": "Ask the violence questions while her husband is present, to be fully transparent",
      "B": "Wait until she mentions a problem herself, because asking directly may offend her",
      "C": "Ask privately with a validated tool, then offer safety planning and referral if positive",
      "D": "Report to the police immediately, since mandatory reporting applies to every adult patient"
    },
    "answer": "C",
    "explanation": "Screening for intimate partner violence should be done privately, without a partner or family member present, and a positive result is followed by safety assessment and referral. Asking in front of a partner can place the patient in danger. Waiting for disclosure misses most cases. Police reporting for a competent adult is not mandatory in most states unless statutory criteria are met, and unilateral reporting can increase risk.",
    "id": 88
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 52-year-old woman smokes 20 cigarettes daily and is ready to quit. She has no contraindications to medication. Which treatment plan is most effective?",
    "options": {
      "A": "Advise her to quit and reassess her readiness at the next annual visit",
      "B": "Prescribe a nicotine patch alone, since combining nicotine products is considered unsafe",
      "C": "Recommend electronic cigarettes as the first-line strategy for quitting cigarette smoking",
      "D": "Offer varenicline or combination nicotine replacement together with behavioral counseling"
    },
    "answer": "D",
    "explanation": "Varenicline and combination nicotine replacement, paired with counseling, have the highest quit rates. Brief advice alone, without medication or follow-up, is less effective, and waiting a year wastes a window of motivation. Combining a patch with a short-acting product is safe and more effective than a patch alone. Electronic cigarettes are not an approved first-line cessation aid, and evidence in adults is insufficient.",
    "id": 89
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 34-year-old woman has a GAD-7 score of 14, reporting months of excessive worry and poor sleep. Which next step is most appropriate?",
    "options": {
      "A": "Prescribe alprazolam 0.5 mg three times daily as first-line long-term treatment",
      "B": "Interview, review medical causes, then offer cognitive behavioral therapy and an SSRI",
      "C": "Reassure her that this score represents mild anxiety and needs no treatment",
      "D": "Order a brain MRI to exclude structural causes of her anxiety symptoms"
    },
    "answer": "B",
    "explanation": "A GAD-7 of 10 or more is positive, and 14 falls in the moderate range, so she needs an interview to confirm the diagnosis and exclude medical causes, followed by psychotherapy, an SSRI or SNRI, or both. Benzodiazepines carry dependence risk and are not first-line for long-term treatment. A score of 14 is not mild. Neuroimaging has no role without neurologic findings.",
    "id": 90
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 30-year-old man answers \"three times\" to the single drug screening question about illegal drug use or nonmedical prescription use in the past year. What is the best next step?",
    "options": {
      "A": "Document a negative screen, since the use he reported was infrequent",
      "B": "Prescribe buprenorphine now to prevent progression to opioid use disorder",
      "C": "Use a validated tool such as the DAST-10 and assess substance and consequences",
      "D": "Order a urine drug screen and send the result to his employer for review"
    },
    "answer": "C",
    "explanation": "One or more uses in the past year is a positive screen, which leads to a further structured assessment of what was used, how often, and with what effects. Calling it negative ignores the threshold. Medication for opioid use disorder is for patients who meet diagnostic criteria, which this answer does not establish. Reporting results to an employer violates confidentiality and the purpose of a clinical screen.",
    "id": 91
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 78-year-old widower scores 7 on the 15-item Geriatric Depression Scale. He reports poor sleep, low energy, and loss of interest in his hobbies. What is the best next step?",
    "options": {
      "A": "Treat as a positive screen and assess suicide risk, cognition, and medications",
      "B": "Interpret the symptoms as normal grief that does not require any further evaluation",
      "C": "Start mirtazapine at once, without any further assessment of his mood symptoms or cognition",
      "D": "Repeat the scale in one year, since scores normally rise with advancing age"
    },
    "answer": "A",
    "explanation": "A score of 5 or more on the 15-item scale is positive and calls for a clinical assessment that includes suicide risk, which is highest in older widowed men, along with cognition, medication review, and medical contributors. Attributing symptoms to normal aging or grief delays treatment. Starting medication without assessment skips diagnosis. Waiting a year is unsafe, and the scale cutoff does not change with age.",
    "id": 92
  },
  {
    "domain": "screening_prevention",
    "chapter": 10,
    "question": "A 29-year-old woman has a PHQ-9 score of 17 with moderate impairment. Before prescribing an SSRI, what is the most important additional assessment?",
    "options": {
      "A": "Obtain a baseline electrocardiogram to measure the QT interval before any prescription is written",
      "B": "Order a bone density scan to evaluate her baseline fracture risk before treatment",
      "C": "Perform a urine pregnancy test only, and then prescribe the SSRI without delay",
      "D": "Ask about prior manic or hypomanic episodes, using the Mood Disorder Questionnaire"
    },
    "answer": "D",
    "explanation": "An antidepressant given to a patient with undiagnosed bipolar disorder can precipitate mania, so a history of elevated mood, decreased need for sleep, or impulsive behavior must be explored first. An electrocardiogram is needed for specific drugs such as high-dose citalopram but is not the key step. Bone density testing is not part of the evaluation. Pregnancy status matters for counseling, but it is not the only, or most important, step.",
    "id": 93
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 47-year-old man has a reading of 148/94 at a sports physical and no prior diagnosis of hypertension. He feels well. What is the best next step in management?",
    "options": {
      "A": "Start chlorthalidone 12.5 mg daily based on this single reading and recheck his electrolytes in two weeks",
      "B": "Order echocardiography and renal artery duplex imaging to look for a secondary cause",
      "C": "Confirm with home blood pressure monitoring or ambulatory monitoring before making a diagnosis",
      "D": "Recommend a low-sodium diet and repeat the office measurement in one year"
    },
    "answer": "C",
    "explanation": "Diagnosis requires confirmation with out-of-office readings or repeated office readings on separate visits, which also screens for white coat hypertension. Starting a diuretic on one reading treats a diagnosis that has not been made. Secondary workup with imaging is reserved for resistant, early-onset or severe disease, and waiting a year after a stage 2 reading delays needed confirmation and treatment.",
    "id": 94
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 58-year-old woman with type 2 diabetes and a urine albumin-to-creatinine ratio of 150 mg/g has a home average of 146/90. She takes metformin only. Which initial antihypertensive is most appropriate?",
    "options": {
      "A": "Lisinopril, because an ACE inhibitor protects the kidney when albuminuria is present",
      "B": "Metoprolol succinate, because beta-blockers prevent cardiovascular events in diabetic patients",
      "C": "Hydralazine, because it lowers pressure without affecting glucose or potassium levels",
      "D": "Doxazosin, because alpha-blockers improve insulin sensitivity and urinary symptoms"
    },
    "answer": "A",
    "explanation": "Diabetes with albuminuria makes an ACE inhibitor or an angiotensin receptor blocker the preferred first-line class because of its renal protection. Metoprolol is reserved for coronary disease, heart failure or rate control and is not a first-line choice. Hydralazine is a late-step vasodilator with no renal benefit. Doxazosin was inferior in the ALLHAT trial for preventing heart failure and is not first line.",
    "id": 95
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 29-year-old woman with a blood pressure of 132/86 is planning pregnancy within a year. She takes lisinopril 20 mg daily. What is the best adjustment?",
    "options": {
      "A": "Continue lisinopril until the pregnancy test is positive and then stop it, since earlier exposure is harmless",
      "B": "Switch to losartan, since angiotensin receptor blockers are safe in pregnancy",
      "C": "Add spironolactone to lower the dose of lisinopril needed for control",
      "D": "Change to extended-release nifedipine or labetalol before she attempts to conceive"
    },
    "answer": "D",
    "explanation": "Nifedipine and labetalol are pregnancy-compatible, and switching before conception avoids fetal exposure during the early weeks. Waiting for a positive test risks first-trimester exposure and the fetal renal and skull complications of ACE inhibitors. Angiotensin receptor blockers carry the same fetal toxicity. Spironolactone is antiandrogenic and not recommended in pregnancy.",
    "id": 96
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 63-year-old man has a blood pressure of 164/98 despite maximal doses of lisinopril, amlodipine and chlorthalidone. His adherence is confirmed and potassium is 3.4 mEq/L. What is the best next step?",
    "options": {
      "A": "Add clonidine 0.1 mg twice daily for central sympathetic suppression",
      "B": "Screen for primary aldosteronism with a morning aldosterone and renin measurement",
      "C": "Replace chlorthalidone with hydrochlorothiazide, which has a gentler electrolyte effect",
      "D": "Stop all drugs for two weeks and repeat the measurements off treatment"
    },
    "answer": "B",
    "explanation": "Resistant hypertension with hypokalemia strongly suggests primary aldosteronism, so a paired aldosterone and renin measurement is appropriate, and spironolactone is the usual fourth drug. Clonidine is a later-step agent with rebound risk. Hydrochlorothiazide is weaker and shorter acting than chlorthalidone. Stopping all treatment in a patient at this level of pressure is unsafe and unnecessary.",
    "id": 97
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 54-year-old Black man without diabetes or kidney disease has stage 2 hypertension at 158/96. Which initial regimen is most appropriate?",
    "options": {
      "A": "Lisinopril alone, titrated monthly to the maximum dose",
      "B": "Atenolol and hydrochlorothiazide combined as two separate tablets taken each morning",
      "C": "Losartan plus valsartan to achieve dual receptor blockade",
      "D": "A single pill combining amlodipine with a thiazide-like diuretic or an ARB"
    },
    "answer": "D",
    "explanation": "A calcium channel blocker with a thiazide-like diuretic or an ARB as a single pill fits a stage 2 patient more than 20/10 above goal and is effective in Black adults. An ACE inhibitor alone is less effective in this group and carries more angioedema. A beta-blocker is not first line. Two receptor blockers together add hyperkalemia and renal injury without benefit.",
    "id": 98
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 66-year-old man runs out of his medications and arrives with a blood pressure of 198/118. He has no headache, chest pain, dyspnea or neurologic symptoms, and his examination is normal. What is the best management?",
    "options": {
      "A": "Restart oral therapy, arrange follow-up within one week, and avoid rapid lowering",
      "B": "Admit to intensive care for intravenous nicardipine to reach 120/80 within the hour",
      "C": "Give sublingual immediate-release nifedipine and observe until the pressure is below 160",
      "D": "Give intravenous labetalol in the clinic and discharge once the pressure is normal"
    },
    "answer": "A",
    "explanation": "Asymptomatic severe elevation without organ injury is managed with oral medication and close follow-up. Admission for intravenous drugs is for true emergencies with organ damage. Immediate-release sublingual nifedipine causes abrupt unpredictable drops and strokes. Rapid intravenous normalization in the clinic risks hypoperfusion in patients whose autoregulation has shifted to a higher range.",
    "id": 99
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 36-year-old woman at 24 weeks of gestation with chronic hypertension has a pressure of 152/96 on repeated readings. Which medication is the best choice?",
    "options": {
      "A": "Enalapril, which is safe and effective throughout pregnancy",
      "B": "Chlorthalidone, which reduces plasma volume and preeclampsia risk",
      "C": "Extended-release nifedipine or labetalol, started to reach below 140/90",
      "D": "Atenolol, which has a long record of safety for the fetus"
    },
    "answer": "C",
    "explanation": "Nifedipine and labetalol are the preferred drugs, with methyldopa as an alternative, and treatment to below 140/90 is supported by the CHAP trial. ACE inhibitors are fetotoxic in the second and third trimesters. Diuretics may reduce plasma volume and are generally avoided. Atenolol has been associated with fetal growth restriction and is not preferred.",
    "id": 100
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 71-year-old woman starts lisinopril and has a creatinine rise from 1.0 to 1.2 mg/dL and a potassium of 4.9 mEq/L two weeks later. What should the physician do?",
    "options": {
      "A": "Stop lisinopril permanently because of acute kidney injury",
      "B": "Continue the drug and repeat the panel in several weeks",
      "C": "Add a potassium-sparing diuretic to prevent further creatinine change",
      "D": "Replace lisinopril with a combination of an ACE inhibitor and an ARB"
    },
    "answer": "B",
    "explanation": "A creatinine rise below 30 percent is expected after starting renin-angiotensin blockade and is not a reason to stop, and a potassium under 5.5 needs only monitoring. Stopping loses a protective drug unnecessarily. Adding a potassium-sparing diuretic would raise the risk of hyperkalemia. Combining an ACE inhibitor and an ARB increases harm without benefit.",
    "id": 101
  },
  {
    "domain": "chronic_disease",
    "chapter": 11,
    "question": "A 15-year-old boy has a blood pressure of 136/84 on three separate visits. He is 5 feet 10 inches tall with a normal body mass index. What is the best interpretation under pediatric guidance?",
    "options": {
      "A": "Normal blood pressure for age, no further evaluation required",
      "B": "Elevated blood pressure that should be reconfirmed in six months",
      "C": "Stage 1 hypertension needing lifestyle changes, evaluation for secondary causes, and follow-up",
      "D": "Stage 2 hypertension requiring immediate medication and a cardiology consult"
    },
    "answer": "C",
    "explanation": "For adolescents aged 13 and older, adult thresholds apply, so 130/80 to 139/89 is stage 1 hypertension and warrants lifestyle therapy, evaluation and close follow-up. Labeling it normal ignores the repeated readings. Elevated blood pressure is 120 to 129 systolic with a diastolic below 80. Stage 2 requires 140/90 or higher, and drug therapy is not immediate for stage 1.",
    "id": 102
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 52-year-old woman with a nonfasting LDL cholesterol of 214 mg/dL and a thyroid-stimulating hormone of 38 mIU/L has fatigue and weight gain. What is the best next step?",
    "options": {
      "A": "Begin atorvastatin 80 mg right away without addressing other causes and recheck the lipid panel in four weeks",
      "B": "Add ezetimibe and a PCSK9 inhibitor because the LDL exceeds 190 mg/dL",
      "C": "Order genetic testing for familial hypercholesterolemia before any treatment decision",
      "D": "Treat the hypothyroidism with levothyroxine and repeat the lipid panel in six to eight weeks"
    },
    "answer": "D",
    "explanation": "Severe hypothyroidism raises LDL substantially, and replacement alone can lower it by 30 to 40 percent, so correcting the secondary cause first is appropriate. Starting a maximal statin immediately may cause muscle toxicity in uncorrected hypothyroidism. Nonstatin injectables are for very-high-risk patients on maximal statin therapy. Genetic testing is not needed before a secondary cause is excluded.",
    "id": 103
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 56-year-old man has a 10-year pooled cohort risk of 9 percent and a brother who had a heart attack at 52. He is unsure about taking a statin. What is the most helpful next test?",
    "options": {
      "A": "Coronary artery calcium score to refine the decision",
      "B": "High-sensitivity troponin to assess for silent myocardial injury",
      "C": "Exercise treadmill testing to identify inducible ischemia in an asymptomatic man",
      "D": "Carotid duplex ultrasound to measure intima-media thickness before deciding on treatment"
    },
    "answer": "A",
    "explanation": "A calcium score helps decide treatment in intermediate-risk patients who are uncertain about starting a statin, with zero allowing deferral and 100 or more supporting treatment. Troponin is for suspected acute injury rather than risk stratification. Stress testing detects obstructive disease in symptomatic patients and is not used for screening asymptomatic ones. Carotid intima-media thickness is not recommended for routine risk assessment.",
    "id": 104
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 62-year-old man with type 2 diabetes, hypertension and an LDL of 118 mg/dL takes no medications other than metformin. Which statin regimen is most appropriate?",
    "options": {
      "A": "Pravastatin 20 mg daily because his LDL is below 130 and he has no symptoms",
      "B": "Lifestyle therapy alone for six months before considering medication",
      "C": "Simvastatin 10 mg daily to limit the risk of diabetes progression",
      "D": "Atorvastatin 40 mg daily because of diabetes with multiple risk factors"
    },
    "answer": "D",
    "explanation": "Adults with diabetes aged 40 to 75 receive at least a moderate-intensity statin, and a high-intensity statin is reasonable when additional risk factors are present, regardless of a modest LDL. Low-dose pravastatin or simvastatin gives low intensity and underdoses him. Deferring medication for lifestyle change ignores the high absolute risk that diabetes and hypertension confer.",
    "id": 105
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 66-year-old man had a myocardial infarction seven weeks ago and takes atorvastatin 80 mg daily with good adherence. His LDL is 88 mg/dL. What is the best next step?",
    "options": {
      "A": "Add ezetimibe 10 mg daily and recheck the lipid panel in four to twelve weeks",
      "B": "Switch to rosuvastatin 5 mg to reduce the risk of muscle symptoms and lower his LDL further",
      "C": "Add niacin 1,000 mg daily to raise his HDL cholesterol",
      "D": "Continue the current regimen and recheck the lipid panel in two years"
    },
    "answer": "A",
    "explanation": "A very-high-risk patient on a maximal statin whose LDL stays above threshold should have ezetimibe added, with a PCSK9 inhibitor next if the LDL remains high. Moving to a much lower statin dose weakens therapy. Niacin did not reduce events on top of statins. Waiting two years leaves a recent-infarct patient exposed to a recurrent event.",
    "id": 106
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 38-year-old man has an LDL of 252 mg/dL, Achilles tendon thickening, and a father who died of a myocardial infarction at age 48. What is the best management?",
    "options": {
      "A": "Calculate his 10-year risk with the pooled cohort equations before deciding, then treat only above fifteen percent",
      "B": "Start a high-intensity statin, test first-degree relatives and consider ezetimibe if needed",
      "C": "Prescribe dietary therapy for six months and repeat the lipid panel",
      "D": "Order a coronary calcium score and treat only if it is elevated"
    },
    "answer": "B",
    "explanation": "Probable familial hypercholesterolemia calls for immediate high-intensity statin therapy and cascade screening, with ezetimibe added when the target is not reached. Risk calculators do not apply when the LDL is at least 190 and underestimate lifetime exposure. Diet alone cannot lower such a level. A calcium score in a young patient is often zero despite high lifetime risk.",
    "id": 107
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 45-year-old man with poorly controlled type 2 diabetes has a fasting triglyceride of 1,480 mg/dL and abdominal discomfort. His lipase is normal. What is the most appropriate approach?",
    "options": {
      "A": "Start icosapent ethyl alone and recheck the triglycerides in a year",
      "B": "Prescribe atorvastatin 80 mg as the sole therapy for hypertriglyceridemia",
      "C": "Begin glucose-lowering therapy, a fibrate, and strict dietary fat and alcohol restriction",
      "D": "Start gemfibrozil together with simvastatin to improve both lipid targets"
    },
    "answer": "C",
    "explanation": "Severe hypertriglyceridemia with uncontrolled diabetes is treated by improving glucose control, starting fenofibrate to prevent pancreatitis, and restricting fat and alcohol. Icosapent ethyl is evidence-based for event reduction at moderate levels, not for acute prevention of pancreatitis. A statin alone lowers triglycerides only modestly. Gemfibrozil with simvastatin increases the risk of myopathy.",
    "id": 108
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 59-year-old woman starts rosuvastatin 20 mg and returns in two months asking to stop because of mild muscle aches. Her creatine kinase and thyroid function are normal. What should the physician do?",
    "options": {
      "A": "Discontinue statins permanently and begin bempedoic acid alone, with no further muscle enzyme testing",
      "B": "Continue the same dose and reassure her without further evaluation",
      "C": "Switch to gemfibrozil, which does not cause muscle symptoms",
      "D": "Hold for several weeks, then rechallenge with a lower dose or a different statin"
    },
    "answer": "D",
    "explanation": "Most muscle complaints on statins are not drug related, so after excluding causes, a brief hold and rechallenge at a lower dose or with another statin usually succeeds. Permanent discontinuation gives up proven benefit before attempting alternatives. Ignoring the complaint harms adherence. Gemfibrozil also causes myopathy and does not substitute for a statin in event prevention.",
    "id": 109
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 63-year-old woman with no cardiovascular disease and a 10-year risk of 11 percent has taken aspirin 81 mg daily for primary prevention for years. She has had a minor gastrointestinal bleed. What should the physician advise?",
    "options": {
      "A": "Continue aspirin and add a proton pump inhibitor",
      "B": "Increase aspirin to 325 mg for better protection",
      "C": "Stop aspirin, since starting it for primary prevention after age 60 is not recommended",
      "D": "Switch to clopidogrel because it causes fewer bleeding events"
    },
    "answer": "C",
    "explanation": "The USPSTF recommends against initiating aspirin for primary prevention in adults aged 60 and older, and a prior bleed tips the balance toward stopping. Adding a proton pump inhibitor reduces gastric injury but does not remove bleeding risk or add benefit. A larger dose increases bleeding without more protection. Clopidogrel is not a primary prevention strategy.",
    "id": 110
  },
  {
    "domain": "chronic_disease",
    "chapter": 12,
    "question": "A 70-year-old woman takes simvastatin 40 mg daily and her physician adds diltiazem for angina. Which concern is most important?",
    "options": {
      "A": "Reduced statin efficacy from competition at the intestinal absorption transporter",
      "B": "Increased statin exposure through CYP3A4 inhibition, raising the risk of myopathy",
      "C": "Increased renal clearance of the statin lowering its serum concentration",
      "D": "Hepatic enzyme induction causing loss of the statin's effect"
    },
    "answer": "B",
    "explanation": "Diltiazem inhibits CYP3A4, raises simvastatin levels and increases myopathy risk, so the simvastatin dose should be capped at 10 mg or switched to pravastatin or rosuvastatin. Diltiazem does not compete at the absorption transporter. It does not increase renal clearance. It inhibits rather than induces hepatic enzymes, so the statin effect is amplified rather than lost.",
    "id": 111
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 52-year-old man has an asymptomatic fasting glucose of 134 mg/dL on a single screening test. What is the best next step?",
    "options": {
      "A": "Start metformin 500 mg daily now and recheck the A1c in three months",
      "B": "Repeat the fasting glucose or obtain an A1c to confirm the diagnosis",
      "C": "Order an oral glucose tolerance test and glutamic acid decarboxylase antibodies",
      "D": "Reassure him that a single reading does not need any further follow-up"
    },
    "answer": "B",
    "explanation": "Without symptoms or a random glucose of 200 or higher, the diagnosis needs two abnormal results, so a repeat fasting glucose or an A1c is the next step. Starting a drug before confirmation is premature. Antibody testing is for suspected autoimmune diabetes, such as a thin patient with ketosis. Ignoring a result in the diabetic range fails to follow up a likely diagnosis.",
    "id": 112
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 67-year-old man with type 2 diabetes has an A1c of 7.6 percent on metformin, an eGFR of 52 and a prior myocardial infarction. Which addition is best?",
    "options": {
      "A": "Glipizide, because it is the least expensive and lowers the A1c most reliably",
      "B": "Saxagliptin, because dipeptidyl peptidase 4 inhibitors lower the cardiovascular risk",
      "C": "Empagliflozin or semaglutide, because of proven cardiovascular benefit independent of the A1c",
      "D": "Regular insulin before meals, because his A1c is above goal and he has long-standing diabetes"
    },
    "answer": "C",
    "explanation": "Established cardiovascular disease calls for an SGLT2 inhibitor or GLP-1 receptor agonist with proven outcome benefit, regardless of A1c. Glipizide lowers glucose but has no cardiovascular benefit and risks hypoglycemia. Saxagliptin did not reduce events and carries a heart failure caution. Mealtime insulin is unnecessary at an A1c of 7.6 and adds hypoglycemia.",
    "id": 113
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 61-year-old woman with type 2 diabetes has an eGFR of 28 mL/min/1.73 m2 and takes metformin 1,000 mg twice daily. What is the best action?",
    "options": {
      "A": "Continue the same dose with a repeat creatinine in a year",
      "B": "Stop metformin because it is contraindicated at an eGFR below 30",
      "C": "Reduce metformin to 500 mg daily and add glyburide",
      "D": "Switch to extended-release metformin at the same total daily dose"
    },
    "answer": "B",
    "explanation": "Metformin is contraindicated when the eGFR is below 30 because of lactic acidosis risk, so it should be stopped. Continuing it, or merely changing the formulation, leaves the risk. A reduced dose is permitted at an eGFR of 30 to 45, not below 30. Glyburide causes prolonged hypoglycemia in kidney disease and is a poor choice.",
    "id": 114
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 58-year-old man with a urine albumin-to-creatinine ratio of 410 mg/g, an eGFR of 48 and a potassium of 4.6 takes lisinopril and empagliflozin. Which addition reduces kidney progression?",
    "options": {
      "A": "Spironolactone 25 mg daily for its antiproteinuric effect",
      "B": "Pioglitazone 30 mg daily to improve insulin sensitivity in the kidney",
      "C": "Losartan added to lisinopril for dual renin-angiotensin blockade and stronger antiproteinuric effect",
      "D": "Finerenone 10 mg daily, with potassium checked after four weeks of therapy"
    },
    "answer": "D",
    "explanation": "Finerenone reduces kidney progression and cardiovascular events in type 2 diabetes with albuminuria when potassium is acceptable. Spironolactone has less outcome evidence in this setting and more hyperkalemia. Pioglitazone does not protect kidney function and causes fluid retention. Combining an ACE inhibitor with an ARB increases hyperkalemia and kidney injury without benefit.",
    "id": 115
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 54-year-old woman takes glargine 48 units at bedtime and metformin. Her fasting glucose is 104 mg/dL but her A1c is 8.4 percent, and her glucose is 250 mg/dL after dinner. What is the best next step?",
    "options": {
      "A": "Increase glargine by 4 units every three days until the A1c is below 7",
      "B": "Add a GLP-1 receptor agonist or prandial insulin rather than more basal insulin",
      "C": "Stop metformin and switch to twice-daily premixed insulin immediately, with meals fixed at set times",
      "D": "Add glimepiride 4 mg to her current insulin regimen"
    },
    "answer": "B",
    "explanation": "A normal fasting glucose with a high A1c and postprandial peaks means the basal dose is adequate, so additional prandial coverage or a GLP-1 receptor agonist is needed. Pushing basal insulin higher invites overnight hypoglycemia and weight gain. Stopping metformin removes a useful drug. A sulfonylurea added to insulin increases the risk of hypoglycemia without solving the postprandial problem.",
    "id": 116
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 44-year-old man develops nausea, vomiting and abdominal pain two days after a viral illness. He takes dapagliflozin and metformin, and his glucose is 210 mg/dL. Which complication is most concerning?",
    "options": {
      "A": "Euglycemic diabetic ketoacidosis associated with SGLT2 inhibitor use",
      "B": "Hyperosmolar hyperglycemic state from severe dehydration and hyperglycemia",
      "C": "Lactic acidosis from metformin accumulation due to kidney impairment",
      "D": "Pancreatitis from long-term use of a dipeptidyl peptidase 4 inhibitor"
    },
    "answer": "A",
    "explanation": "SGLT2 inhibitors can cause ketoacidosis with near-normal glucose during illness or poor intake, so ketones and a bicarbonate should be checked. Hyperosmolar states require glucose above 600. Lactic acidosis would need kidney failure or hypoxia, which his history does not suggest. He takes no dipeptidyl peptidase 4 inhibitor, so pancreatitis from that drug does not apply.",
    "id": 117
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 71-year-old woman on glargine and glipizide has had two episodes of nighttime hypoglycemia to 52 mg/dL. Her A1c is 6.4 percent. What is the best management?",
    "options": {
      "A": "Continue the regimen and advise a bedtime snack to cover the nighttime lows",
      "B": "Switch glargine to bedtime NPH to lower the nocturnal glucose peak",
      "C": "Relax the A1c goal, reduce or stop the sulfonylurea, lower the basal dose and prescribe glucagon",
      "D": "Add a dipeptidyl peptidase 4 inhibitor to allow a lower insulin dose"
    },
    "answer": "C",
    "explanation": "An older adult with recurrent level 2 hypoglycemia and an A1c of 6.4 is overtreated, so the goal should be relaxed, the sulfonylurea stopped or reduced, basal insulin lowered and glucagon prescribed. A bedtime snack treats the symptom without correcting the overtreatment. NPH has a greater overnight peak and more nocturnal lows. Adding another agent adds complexity without addressing the cause.",
    "id": 118
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 38-year-old woman with a prior pregnancy complicated by gestational diabetes has a BMI of 31 and an A1c of 6.1 percent. What is the best recommendation?",
    "options": {
      "A": "Reassure her that this result is normal and repeat the A1c in five years",
      "B": "Start basal insulin now to prevent her progression to overt diabetes within the next year",
      "C": "Refer her to a structured diabetes prevention program and repeat testing yearly",
      "D": "Begin a sulfonylurea because her pancreatic reserve is declining"
    },
    "answer": "C",
    "explanation": "An A1c of 6.1 percent is prediabetes, and prior gestational diabetes with obesity is a strong indication for an intensive lifestyle program with annual testing, and metformin may be added. Waiting five years ignores a high progression risk. Insulin and sulfonylureas are not used to prevent diabetes and cause hypoglycemia and weight gain.",
    "id": 119
  },
  {
    "domain": "chronic_disease",
    "chapter": 13,
    "question": "A 47-year-old man with newly diagnosed type 2 diabetes has an A1c of 11.2 percent, a glucose of 340 mg/dL, polyuria and a 12-pound weight loss. What is the best initial treatment?",
    "options": {
      "A": "Metformin alone with a repeat A1c in three months",
      "B": "Basal insulin along with metformin and lifestyle change, with later de-escalation",
      "C": "A low-dose sulfonylurea alone for symptom control and a repeat A1c later",
      "D": "Dietary change alone for three months to avoid medication"
    },
    "answer": "B",
    "explanation": "Marked hyperglycemia with weight loss and catabolic symptoms favors starting insulin early with metformin, and the insulin can often be reduced as glucotoxicity resolves. Metformin alone is too slow and weak to control a glucose of 340. A sulfonylurea alone is unlikely to reach the goal and risks hypoglycemia. Diet alone delays treatment in a symptomatic patient.",
    "id": 120
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 44-year-old woman has a BMI of 37, a waist of 42 inches, a blood pressure of 136/86, an A1c of 6.1 percent and loud snoring. What is the most appropriate approach?",
    "options": {
      "A": "Advise her to lose weight on her own and return in a year",
      "B": "Refer for gastric bypass without any trial of lifestyle therapy",
      "C": "Order a thyroid-stimulating hormone and treat any abnormality before addressing weight",
      "D": "Offer intensive lifestyle therapy, discuss pharmacotherapy and screen for sleep apnea"
    },
    "answer": "D",
    "explanation": "Class 2 obesity with prediabetes, borderline hypertension and probable sleep apnea warrants intensive behavioral therapy, consideration of an incretin drug and a sleep apnea evaluation. Brief advice alone rarely works, and a year of waiting is too long. Surgery is an option but is not required before offering other tiers. A thyroid test is not needed unless symptoms or signs point to it, and mild hypothyroidism rarely explains obesity.",
    "id": 121
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 36-year-old woman with a BMI of 35 plans to conceive in the next few months and asks about a weight loss medication. Which drug should be avoided?",
    "options": {
      "A": "Orlistat taken with meals for modest weight loss",
      "B": "Phentermine-topiramate because of the risk of oral clefts",
      "C": "Intensive lifestyle therapy with a registered dietitian before she conceives",
      "D": "Folic acid supplementation started before conception to prevent neural tube defects"
    },
    "answer": "B",
    "explanation": "Topiramate is teratogenic, linked to cleft lip and palate, so phentermine-topiramate needs a negative pregnancy test and contraception and is avoided when conception is planned. Orlistat is minimally absorbed and not teratogenic, though it is less effective. Dietitian-led lifestyle therapy is safe and appropriate before pregnancy. Folic acid is recommended before conception and is not a drug to avoid.",
    "id": 122
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 49-year-old man with a BMI of 34 and type 2 diabetes has an A1c of 8.0 percent on metformin. He has a family history of medullary thyroid carcinoma in his mother. Which medication is contraindicated?",
    "options": {
      "A": "Semaglutide 2.4 mg weekly, titrated slowly over several months from a low dose",
      "B": "Empagliflozin 10 mg daily, which also treats his diabetes with modest weight loss",
      "C": "Orlistat 120 mg with meals, which acts locally in the gut",
      "D": "Naltrexone-bupropion titrated over four weeks, avoided only in opioid users or seizures"
    },
    "answer": "A",
    "explanation": "GLP-1 receptor agonists are contraindicated with a personal or family history of medullary thyroid carcinoma or multiple endocrine neoplasia type 2. Empagliflozin does not carry that warning and treats diabetes with modest weight loss. Orlistat acts locally in the gut and has no thyroid concern. Naltrexone-bupropion has its own cautions regarding seizures and blood pressure but not thyroid cancer.",
    "id": 123
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 57-year-old man starts semaglutide titration and at the 1.0 mg dose reports persistent nausea and vomiting after large meals. What is the best advice?",
    "options": {
      "A": "Stop the drug permanently because the nausea is an allergic reaction",
      "B": "Skip meals and avoid fluids to reduce symptoms until the nausea fully resolves on its own later",
      "C": "Double the dose to speed adaptation of the gut",
      "D": "Eat smaller, lower-fat meals, stay hydrated, and remain at the current dose until tolerated"
    },
    "answer": "D",
    "explanation": "Gastrointestinal effects are dose related and common, and are usually managed with smaller low-fat meals, fluids and a slower titration, staying at the current dose if needed. Nausea is not an allergic reaction. Skipping meals worsens nutrition and does not treat the cause. Doubling the dose would intensify the symptoms and risks dehydration and kidney injury.",
    "id": 124
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 58-year-old man on glargine, glimepiride and semaglutide has lost 12 kg and now has morning glucose readings of 62 mg/dL and shakiness. What is the best adjustment?",
    "options": {
      "A": "Increase glargine to compensate for the weight loss",
      "B": "Reduce or stop the glimepiride and lower the basal insulin dose",
      "C": "Add a second sulfonylurea to stabilize glucose levels",
      "D": "Stop the semaglutide because it is causing hypoglycemia directly"
    },
    "answer": "B",
    "explanation": "As weight and insulin resistance fall, sulfonylureas and insulin need to be reduced to avoid hypoglycemia. Semaglutide alone seldom causes hypoglycemia, so stopping it forfeits benefit when the other agents are the problem. Raising glargine would deepen the lows. A second sulfonylurea would increase the hypoglycemia risk further.",
    "id": 125
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 41-year-old man with a BMI of 43, type 2 diabetes and severe gastroesophageal reflux asks about surgery. Which operation is most appropriate?",
    "options": {
      "A": "Adjustable gastric banding because it is reversible and avoids rearranging his anatomy",
      "B": "Sleeve gastrectomy, since it is the most commonly performed operation",
      "C": "Roux-en-Y gastric bypass, which treats reflux and gives greater weight loss",
      "D": "Intragastric balloon placement because it avoids any surgical risk"
    },
    "answer": "C",
    "explanation": "Roux-en-Y bypass produces greater weight loss and diabetes remission and improves reflux, so it is favored when significant reflux exists. Sleeve gastrectomy can worsen or cause reflux. Gastric banding is seldom used because of complications and inferior results. A balloon gives smaller weight loss and is temporary, so it is less suitable for class 3 obesity with diabetes.",
    "id": 126
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 13-year-old girl has a BMI at the 98th percentile, an A1c of 5.9 percent and acanthosis nigricans. Which plan follows current pediatric guidance?",
    "options": {
      "A": "Watchful waiting for six months before any intervention, since most children outgrow weight concerns",
      "B": "Intensive health behavior and lifestyle treatment now, with consideration of pharmacotherapy",
      "C": "Reassurance that she will outgrow the weight during puberty",
      "D": "Immediate bariatric surgery referral because of the prediabetes"
    },
    "answer": "B",
    "explanation": "The 2023 pediatric guideline advises offering evaluation and intensive family-based lifestyle treatment immediately, with pharmacotherapy for adolescents aged 12 and older. Watchful waiting was explicitly discouraged. Expecting resolution with puberty is incorrect, since obesity tends to persist. Surgery is reserved for older adolescents with severe obesity, not a girl at the 98th percentile.",
    "id": 127
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 33-year-old woman reports eating large amounts of food quickly at night with a sense of loss of control and shame. Which condition is most likely?",
    "options": {
      "A": "Binge eating disorder, which responds to cognitive behavioral therapy",
      "B": "Cushing syndrome requiring a late-night salivary cortisol test",
      "C": "Hypothyroidism that explains her weight gain and appetite",
      "D": "Bulimia nervosa with regular purging after each episode"
    },
    "answer": "A",
    "explanation": "Recurrent episodes of eating large amounts with loss of control and distress, without compensatory purging, define binge eating disorder, treated with cognitive behavioral therapy. Cushing syndrome produces physical signs, such as striae and weakness, not this behavior. Hypothyroidism alone does not cause binge episodes. Bulimia requires regular compensatory behaviors such as vomiting, which she does not report.",
    "id": 128
  },
  {
    "domain": "chronic_disease",
    "chapter": 14,
    "question": "A 29-year-old woman with schizophrenia gained 22 pounds in three months after starting olanzapine. Which intervention is best supported?",
    "options": {
      "A": "Add metformin and discuss a switch to a weight-neutral antipsychotic with her psychiatrist",
      "B": "Start phentermine monotherapy for rapid weight reduction over the next several months",
      "C": "Stop the antipsychotic right away without consulting her treating psychiatrist first",
      "D": "Advise her to eat less, exercise more, avoid the new drug, and recheck in a year"
    },
    "answer": "A",
    "explanation": "Metformin attenuates antipsychotic-related weight gain, and a switch to a metabolically friendlier agent such as aripiprazole or ziprasidone is reasonable when coordinated with psychiatry. Phentermine can worsen psychosis and anxiety. Stopping the antipsychotic risks relapse. Brief advice without monitoring or intervention ignores the rapid gain and the cardiometabolic harm.",
    "id": 129
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 56-year-old man with hypertension has a normal creatinine and a normal urinalysis dipstick. No urine albumin test has ever been done. What is the best next step in screening for CKD?",
    "options": {
      "A": "Order a 24-hour urine collection for total protein every year",
      "B": "Measure a spot urine albumin-to-creatinine ratio and an eGFR",
      "C": "Repeat the dipstick at each visit and refer if it is positive",
      "D": "Obtain a kidney ultrasound to exclude structural disease"
    },
    "answer": "B",
    "explanation": "Hypertension is a risk factor, so testing needs an eGFR and a spot ACR, since albuminuria can exist with a normal creatinine. A 24-hour urine collection is cumbersome and no longer required. A dipstick misses moderately increased albuminuria. Ultrasound is not the initial screening test in asymptomatic patients.",
    "id": 130
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 62-year-old man with type 2 diabetes, an eGFR of 44 and an ACR of 620 mg/g takes losartan 100 mg and metformin 1,000 mg twice daily. Which change is most appropriate?",
    "options": {
      "A": "Add an SGLT2 inhibitor and reduce metformin to a maximum of 1,000 mg daily",
      "B": "Add lisinopril to losartan for dual blockade of the renin-angiotensin system",
      "C": "Stop losartan because the eGFR is below 45 and albuminuria is present",
      "D": "Continue the current regimen because the eGFR is above 30"
    },
    "answer": "A",
    "explanation": "An SGLT2 inhibitor slows progression in CKD with albuminuria, and metformin should be limited to 1,000 mg daily at an eGFR of 30 to 44. Combining an ACE inhibitor with an ARB raises hyperkalemia and injury without benefit. Stopping the ARB removes the cornerstone therapy for albuminuria. Continuing full-dose metformin ignores the dose limit and misses organ protection.",
    "id": 131
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "Two weeks after starting lisinopril, a 60-year-old woman has a creatinine rise from 1.4 to 1.7 mg/dL and a potassium of 5.0 mEq/L. She feels well. What should be done?",
    "options": {
      "A": "Continue lisinopril and recheck in a few weeks since the rise is under 30 percent",
      "B": "Stop lisinopril and order renal artery imaging to look for bilateral stenosis",
      "C": "Replace lisinopril with a thiazide diuretic to avoid any further creatinine change",
      "D": "Add a potassium binder and double the dose of lisinopril"
    },
    "answer": "A",
    "explanation": "A creatinine rise below 30 percent is an expected hemodynamic effect of renin-angiotensin blockade, so the drug should continue with monitoring. Stopping it and imaging is for a rise above 30 percent or other clues of renal artery stenosis. A thiazide does not provide the same antiproteinuric benefit. A binder and a doubled dose are unneeded with a potassium of 5.0.",
    "id": 132
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 24-year-old woman has brownish urine the day after a sore throat. Urinalysis shows dysmorphic red cells and an ACR of 180 mg/g that persists. What is the best next step?",
    "options": {
      "A": "Refer to urology for cystoscopy to exclude bladder malignancy",
      "B": "Treat with an empiric course of antibiotics for pyelonephritis",
      "C": "Reassure her that this is benign orthostatic proteinuria",
      "D": "Refer to nephrology for evaluation of glomerular disease such as IgA nephropathy"
    },
    "answer": "D",
    "explanation": "Dysmorphic red cells with albuminuria point to a glomerular source, and synpharyngitic hematuria is typical of IgA nephropathy, so nephrology referral is indicated. Cystoscopy is for suspected urologic bleeding in older or high-risk patients. Antibiotics treat infection, which is not suggested. Orthostatic proteinuria does not cause hematuria and is excluded by a normal first-morning sample.",
    "id": 133
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 70-year-old woman with CKD stage 3b takes lisinopril and hydrochlorothiazide and uses naproxen daily for osteoarthritis. Her creatinine has risen. What is the best action?",
    "options": {
      "A": "Stop naproxen and use acetaminophen or topical therapy for pain",
      "B": "Increase hydrochlorothiazide to improve the blood pressure and reduce her swelling",
      "C": "Switch naproxen to a higher dose of aspirin",
      "D": "Add a second ACE inhibitor to protect the kidney"
    },
    "answer": "A",
    "explanation": "Combining a nonsteroidal drug with a diuretic and a renin-angiotensin blocker is the triple whammy that causes acute kidney injury, so the nonsteroidal drug must be stopped and acetaminophen or topical agents used. Raising the diuretic worsens volume depletion. High-dose aspirin is also a nonsteroidal drug that reduces renal perfusion. Adding another ACE inhibitor would increase hyperkalemia and injury.",
    "id": 134
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 66-year-old man with an eGFR of 24 has a hemoglobin of 9.4 g/dL, a ferritin of 90 ng/mL and a transferrin saturation of 14 percent. What is the best next step?",
    "options": {
      "A": "Start an erythropoiesis-stimulating agent immediately to reach a hemoglobin of 13",
      "B": "Order a bone marrow biopsy to evaluate for myelodysplasia",
      "C": "Begin iron repletion before considering an erythropoiesis-stimulating agent",
      "D": "Transfuse two units of red cells to correct the anemia"
    },
    "answer": "C",
    "explanation": "Iron deficiency is evident from the low ferritin and saturation, so iron should be replaced first, orally or intravenously, before an erythropoiesis-stimulating agent. Targeting a hemoglobin of 13 is unsafe because higher targets increased stroke and thrombosis. A biopsy is premature. Transfusion should be avoided in patients who may become transplant candidates because of sensitization.",
    "id": 135
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 59-year-old woman with type 2 diabetes has an eGFR that has fallen from 45 to 31 over two years, with an ACR of 750 mg/g. What is the best next step?",
    "options": {
      "A": "Continue management in primary care and repeat labs in a year",
      "B": "Refer to nephrology and begin education about kidney replacement options",
      "C": "Stop all renin-angiotensin blockade to preserve the remaining kidney function",
      "D": "Order a kidney biopsy through interventional radiology before any other treatment starts"
    },
    "answer": "B",
    "explanation": "An eGFR near 30, severely increased albuminuria and rapid decline each meet referral criteria, and education on replacement therapy should start. Waiting a year risks missed planning. Stopping renin-angiotensin blockade removes protection and is not indicated. Biopsy is for suspected nondiabetic disease and should be decided by nephrology, not ordered first.",
    "id": 136
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 55-year-old man with CKD stage 3b has a potassium of 5.8 mEq/L on lisinopril, with no electrocardiogram changes and a nonhemolyzed sample. He eats a diet high in fruit and uses a potassium-based salt substitute. What is the best management?",
    "options": {
      "A": "Stop lisinopril permanently and avoid all renin-angiotensin blockade",
      "B": "Give intravenous calcium and insulin with glucose in the clinic",
      "C": "Stop the salt substitute, review diet and drugs, and consider a potassium binder to continue lisinopril",
      "D": "Add spironolactone to promote renal protection and further lower his blood pressure"
    },
    "answer": "C",
    "explanation": "Mild hyperkalemia without electrocardiogram changes is managed by removing the sources, such as the salt substitute, optimizing diuretics and acidosis, and adding a binder so renin-angiotensin blockade can continue. Permanent discontinuation forfeits benefit. Intravenous therapy is for severe or symptomatic hyperkalemia. Spironolactone would raise potassium further.",
    "id": 137
  },
  {
    "domain": "chronic_disease",
    "chapter": 15,
    "question": "A 50-year-old man with CKD needs a colonoscopy bowel preparation. His eGFR is 38. Which preparation should be avoided?",
    "options": {
      "A": "Polyethylene glycol electrolyte solution given as split doses the evening before",
      "B": "Sodium phosphate preparation because of the risk of phosphate nephropathy",
      "C": "Magnesium citrate in a single standard dose, accepting a small magnesium load",
      "D": "A low-residue diet for one day before using any laxative preparation"
    },
    "answer": "B",
    "explanation": "Sodium phosphate preparations can cause acute phosphate nephropathy in CKD and should be avoided. Polyethylene glycol is the preferred preparation in kidney disease. Magnesium citrate carries a risk of hypermagnesemia in advanced CKD, but a standard single dose is a lesser concern at this eGFR. A low-residue diet is harmless and does not injure the kidney.",
    "id": 138
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 24-year-old man has wheeze with exercise and two nighttime awakenings monthly. He uses albuterol twice weekly, with one oral steroid course last year. Which regimen is preferred for an adult under current GINA guidance?",
    "options": {
      "A": "Daily low-dose long-acting beta agonist alone, plus albuterol as needed for breakthrough symptoms",
      "B": "Albuterol alone as needed, with a trial of montelukast if symptoms persist at follow-up",
      "C": "Low-dose inhaled corticosteroid with formoterol taken as needed for symptoms, replacing the albuterol inhaler entirely",
      "D": "Daily high-dose inhaled corticosteroid plus a long-acting muscarinic antagonist, with albuterol kept for rescue only"
    },
    "answer": "C",
    "explanation": "Low-dose inhaled corticosteroid with formoterol used on demand treats symptoms and inflammation together and lowers severe exacerbation risk compared with albuterol alone, which is why it is the preferred reliever track. A long-acting beta agonist given without an inhaled corticosteroid raises the risk of asthma-related death and is contraindicated. Albuterol alone leaves inflammation untreated, and montelukast is a weaker option with a neuropsychiatric boxed warning. High-dose steroid with a muscarinic antagonist is excessive for mild disease and skips the lower steps.",
    "id": 139
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 31-year-old woman has a six-week nocturnal cough and exertional wheeze. Spirometry is normal, with an FEV1/FVC of 0.78 and no bronchodilator response. Suspicion for asthma remains high. What is the most appropriate next step?",
    "options": {
      "A": "Arrange a methacholine bronchoprovocation challenge or a two-week home peak flow diary to look for variability",
      "B": "Reassure her that normal spirometry rules out asthma and recommend an over-the-counter antihistamine",
      "C": "Prescribe a six-week course of oral prednisone to see whether her cough resolves completely before any further testing",
      "D": "Order a high-resolution chest CT scan before any other testing, to exclude interstitial lung disease"
    },
    "answer": "A",
    "explanation": "Asthma is variable by definition, so a normal spirogram between episodes does not exclude it, and challenge testing or peak flow variability above 10 percent can document variable obstruction. Reassurance with an antihistamine ignores the high pretest probability and delays treatment. An empiric prolonged oral steroid course carries real harm without confirming the diagnosis and is not how asthma is established. Chest CT is not an early step in a typical presentation and would add radiation without answering whether variable obstruction exists.",
    "id": 140
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 40-year-old man on medium-dose budesonide-formoterol has an Asthma Control Test score of 14 and needs albuterol daily. His inhaler is a metered-dose device used without a spacer. What should be done first?",
    "options": {
      "A": "Add an oral leukotriene antagonist to his regimen now, then reassess his symptoms in four weeks",
      "B": "Review his inhaler technique and adherence, introduce a spacer, and address triggers before stepping up",
      "C": "Start a biologic agent directed at eosinophilic inflammation without further testing or evaluation of his adherence",
      "D": "Switch him to a daily oral theophylline preparation and recheck serum levels in one week"
    },
    "answer": "B",
    "explanation": "Poor technique, nonadherence and uncontrolled triggers are the most common reasons for apparent treatment failure, so these are verified before escalating. Adding montelukast first would be adding therapy to a possibly inadequate delivery. A biologic is reserved for severe asthma confirmed after technique, adherence and comorbidities are checked. Theophylline has a narrow therapeutic window, many drug interactions and is no longer favored.",
    "id": 141
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 7-year-old girl has asthma symptoms daily and wakes nightly. She has never taken a controller. According to the NAEPP approach, which initial therapy is most appropriate?",
    "options": {
      "A": "Albuterol by nebulizer whenever she has symptoms, without any daily preventive medication added",
      "B": "Daily low-dose long-acting beta agonist alone, with a spacer for delivery to the airways",
      "C": "Daily montelukast alone for four weeks, then reassess her symptoms and nighttime awakenings",
      "D": "Daily inhaled corticosteroid at low to medium dose, with a spacer and a short-acting reliever"
    },
    "answer": "D",
    "explanation": "Daily symptoms with nightly awakenings indicate persistent disease that needs an anti-inflammatory controller, and an inhaled corticosteroid with a spacer is the foundation at this age. Relying on a reliever alone treats symptoms and leaves inflammation. A long-acting beta agonist by itself is not safe for asthma without a steroid. Montelukast is a weaker alternative and carries neuropsychiatric warnings, so it is not the preferred drug.",
    "id": 142
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 55-year-old man presents with an acute exacerbation. He speaks in short phrases, has an oxygen saturation of 90 percent and a peak flow of 40 percent of predicted. Which treatment combination is best?",
    "options": {
      "A": "Oxygen, albuterol repeated every 20 minutes, ipratropium, and early systemic corticosteroid within the first hour",
      "B": "Oxygen, sedation with a benzodiazepine for anxiety, and a single dose of albuterol, then observe for several hours",
      "C": "Antibiotics for presumed infection, albuterol once, and discharge with return precautions only",
      "D": "Intravenous aminophylline infusion first, with steroids delayed until the response to bronchodilators is known"
    },
    "answer": "A",
    "explanation": "Moderate to severe exacerbations need repeated short-acting bronchodilator doses, an anticholinergic, supplemental oxygen and early oral or intravenous steroid, which hastens recovery and reduces relapse. Sedatives can suppress respiratory drive and are avoided. Antibiotics are not indicated without evidence of bacterial infection, and a single bronchodilator dose with discharge is unsafe at this severity. Aminophylline adds toxicity without benefit, and delaying steroids slows recovery.",
    "id": 143
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 29-year-old pregnant woman at 12 weeks has well-controlled asthma on low-dose inhaled budesonide. She asks whether to stop her inhaler to protect the baby. What is the best response?",
    "options": {
      "A": "Stop all asthma medications until the second trimester, then restart at a lower dose",
      "B": "Replace her inhaled steroid with oral prednisone, which has better fetal safety data than inhaled drugs in pregnancy",
      "C": "Continue her inhaled corticosteroid, because uncontrolled asthma poses greater fetal risk than the medication does",
      "D": "Switch to montelukast alone, since it is considered safer than any inhaled steroid at every stage of pregnancy"
    },
    "answer": "C",
    "explanation": "Uncontrolled maternal asthma causes hypoxia and is linked to preterm birth and low birth weight, so maintaining control outweighs the small risk of inhaled steroids, and budesonide has the most reassuring pregnancy data. Stopping medications invites exacerbation. Oral prednisone is a systemic exposure with more side effects and is reserved for exacerbations. Montelukast is a less effective controller and has no proven safety advantage over inhaled steroids.",
    "id": 144
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 36-year-old woman with asthma has been controlled for six months on medium-dose inhaled corticosteroid-formoterol, with an Asthma Control Test score of 24 and no exacerbations. What is the best action?",
    "options": {
      "A": "Continue the current dose indefinitely, because stepping down invites relapse and loss of her control",
      "B": "Stop the inhaled corticosteroid entirely and use albuterol alone for any breakthrough symptoms",
      "C": "Add montelukast and a long-acting muscarinic antagonist to prevent any future deterioration in lung function",
      "D": "Reduce the inhaled steroid dose by roughly one quarter to one half and reassess in three months"
    },
    "answer": "D",
    "explanation": "After about three months of good control, guidelines advise reducing the inhaled corticosteroid dose by 25 to 50 percent to find the lowest effective step, with reassessment. Continuing unchanged forever gives unneeded exposure. Complete withdrawal of the steroid risks recurrence of exacerbations, and albuterol alone is not appropriate. Adding more controllers to a well-controlled patient is step-up therapy that is not needed.",
    "id": 145
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 48-year-old man with adult-onset asthma, nasal polyps and a blood eosinophil count of 520 developed severe wheeze after taking ibuprofen. Which pain reliever is the safest to recommend?",
    "options": {
      "A": "Naproxen, since its longer half-life means fewer doses and less overall exposure to the drug each week",
      "B": "Acetaminophen at standard doses, avoiding cyclooxygenase inhibitors that provoke bronchospasm",
      "C": "Diclofenac gel applied to a large body surface area, avoiding the oral route",
      "D": "Aspirin at low dose, because the benefit for heart disease outweighs the risk"
    },
    "answer": "B",
    "explanation": "The picture of asthma, nasal polyps and reaction to a cyclooxygenase-1 inhibitor is aspirin-exacerbated respiratory disease, so acetaminophen at usual doses is a safer analgesic. Naproxen shares the same mechanism and can trigger a severe attack regardless of half-life. Aspirin is the classic precipitant in this syndrome. Topical diclofenac is absorbed systemically to some degree and carries the same class risk in a sensitive patient.",
    "id": 146
  },
  {
    "domain": "chronic_disease",
    "chapter": 16,
    "question": "A 19-year-old college student has used an albuterol canister every three weeks for six months and had three prednisone courses this year. Which statement about his risk is most accurate?",
    "options": {
      "A": "Frequent reliever use and repeated steroid courses mark high exacerbation risk and call for stepping up controller therapy",
      "B": "Using albuterol this often reflects good symptom control because he is treating symptoms promptly and early on",
      "C": "Three steroid courses per year is acceptable and does not alter the choice of long-term therapy",
      "D": "His risk is low as long as his baseline spirometry between episodes is normal and he feels well"
    },
    "answer": "A",
    "explanation": "Overuse of the short-acting reliever and repeated oral steroid bursts are risk factors for severe exacerbations and mean the controller regimen is inadequate, so it should be stepped up after checking technique and adherence. Heavy albuterol use reflects poor control, not good control. Several steroid courses a year signal uncontrolled disease with cumulative steroid toxicity. Normal spirometry between episodes does not lower the risk, because asthma is a variable disease.",
    "id": 147
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 62-year-old man with a 40 pack-year history has chronic cough and dyspnea on stairs. Post-bronchodilator spirometry shows FEV1/FVC of 0.58 and FEV1 of 64 percent predicted. What is the diagnosis and GOLD grade?",
    "options": {
      "A": "Asthma with fixed obstruction, which requires a methacholine challenge before treatment can begin",
      "B": "Restrictive lung disease, because the FEV1 is reduced to under seventy percent of predicted",
      "C": "Chronic bronchitis without any airflow obstruction, since the ratio is above the lower limit of normal for age",
      "D": "COPD, GOLD grade 2 moderate airflow limitation, based on the persistent post-bronchodilator ratio below 0.70"
    },
    "answer": "D",
    "explanation": "A post-bronchodilator ratio below 0.70 with compatible symptoms and exposure confirms COPD, and an FEV1 of 50 to 79 percent defines grade 2. Asthma with fixed obstruction would not need challenge testing here, and the history is typical of COPD. A restrictive process has a normal or high ratio and reduced volumes, which is not the pattern. A ratio of 0.58 is well below the cutoff, so there is obstruction.",
    "id": 148
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 55-year-old woman smokes a pack a day and has no respiratory symptoms. She asks whether she should have spirometry to check her lungs. What is the best response?",
    "options": {
      "A": "Spirometry should be done yearly in all smokers older than 50 to detect early obstruction",
      "B": "Screening spirometry in asymptomatic adults is not recommended; address tobacco cessation and lung cancer screening eligibility instead",
      "C": "A chest radiograph every year is the recommended test for finding early obstructive lung disease",
      "D": "Order a blood eosinophil count and alpha-1 antitrypsin level to screen all current smokers"
    },
    "answer": "B",
    "explanation": "The USPSTF recommends against spirometry screening in asymptomatic adults, because detecting mild obstruction does not improve outcomes, and the best use of the visit is to treat tobacco use and consider low-dose CT if she meets age and pack-year criteria. Yearly spirometry has no supporting evidence. A chest radiograph does not detect early obstruction. Eosinophil and alpha-1 levels are not screening tests for smokers without disease.",
    "id": 149
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 66-year-old man has COPD with an mMRC score of 3, a CAT of 22, and no exacerbations last year. His FEV1 is 48 percent. What is the preferred initial regimen?",
    "options": {
      "A": "Inhaled corticosteroid alone twice daily, with albuterol held for severe symptoms",
      "B": "Single short-acting bronchodilator used as needed, and reassessment in six months",
      "C": "Combination LABA plus LAMA, with a short-acting bronchodilator as rescue",
      "D": "Daily oral prednisone at low dose to reduce the high symptom burden"
    },
    "answer": "C",
    "explanation": "High symptom burden with low exacerbation risk places him in group B, for which dual bronchodilation gives greater improvement in lung function and dyspnea than a single agent. An inhaled corticosteroid alone is not a COPD regimen and adds pneumonia risk. A short-acting agent alone undertreats this symptom level. Long-term oral steroids have no role in stable COPD and cause myopathy and other harm.",
    "id": 150
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 70-year-old woman on LABA plus LAMA has had two moderate exacerbations this year. Her blood eosinophil count, measured while stable, is 280 cells per microliter. What is the best next step?",
    "options": {
      "A": "Add a long-term oral prednisone course of ten milligrams daily for prevention",
      "B": "Stop all inhalers and rely on albuterol alone for symptoms",
      "C": "Switch the regimen to an inhaled corticosteroid alone, removing both long-acting bronchodilators and the rescue inhaler",
      "D": "Escalate to triple therapy with an inhaled corticosteroid, after checking inhaler technique"
    },
    "answer": "D",
    "explanation": "Continued exacerbations on dual therapy with eosinophils of 100 or more support adding an inhaled corticosteroid, giving triple therapy, which reduces exacerbations. Daily oral steroids cause serious adverse effects and are not recommended. Withdrawing maintenance bronchodilators would worsen control. An inhaled corticosteroid alone abandons the bronchodilators that remain the foundation of therapy.",
    "id": 151
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 74-year-old man with COPD has a resting oxygen saturation of 87 percent on room air at two visits three weeks apart, with no acute illness. What is the best intervention?",
    "options": {
      "A": "Prescribe long-term oxygen for at least 15 hours daily, because this improves survival",
      "B": "Order supplemental oxygen only during sleep and exercise, to be used as comfort measures without survival benefit",
      "C": "Observe without treatment until the saturation falls below 80 percent at rest",
      "D": "Give a trial of an oral steroid taper to raise the saturation"
    },
    "answer": "A",
    "explanation": "A stable resting saturation of 88 percent or lower, confirmed on repeat testing, meets criteria for long-term oxygen, which improves survival when used at least 15 hours a day. Restricting oxygen to sleep and exertion does not give the survival benefit. Waiting for a value below 80 percent is not the criterion. Oral steroids do not correct chronic hypoxemia and cause harm if given long term.",
    "id": 152
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 68-year-old man with COPD has increased dyspnea, sputum volume and purulence for three days, with no fever or chest pain. What is the best outpatient treatment?",
    "options": {
      "A": "Antibiotic alone for ten days, withholding steroids to prevent hyperglycemia, infection and further hospital admission",
      "B": "High-flow oxygen at home to bring his saturation to ninety-eight percent",
      "C": "Increased bronchodilator, prednisone 40 mg daily for five days, and a five-day antibiotic course",
      "D": "Intravenous aminophylline infusion in the office, followed by observation overnight"
    },
    "answer": "C",
    "explanation": "With increased dyspnea, sputum volume and purulence, an antibiotic is indicated, and a five-day course of oral prednisone shortens recovery and reduces relapse, along with more bronchodilator. Withholding steroids and extending the antibiotic misses the evidence. High-flow oxygen to a normal saturation risks worsening hypercapnia, where the target is 88 to 92 percent. Aminophylline has a narrow safety margin and no role here.",
    "id": 153
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 59-year-old man with newly confirmed COPD has emphysema at an early age and minimal smoking history. His father had liver cirrhosis. Which test is most appropriate?",
    "options": {
      "A": "Sweat chloride test, to exclude cystic fibrosis in an adult",
      "B": "Serum alpha-1 antitrypsin level, with genotype testing if the level is low",
      "C": "Bronchoscopy with biopsy of the airway to look for cancer",
      "D": "Antinuclear antibody panel to exclude an autoimmune cause of emphysema in a young adult nonsmoker"
    },
    "answer": "B",
    "explanation": "Early-onset emphysema with little smoking and a family history of liver disease suggests alpha-1 antitrypsin deficiency, and everyone with COPD should have the level checked at least once. A sweat chloride test is not the first approach for this pattern. Bronchoscopy is invasive and not indicated without a mass. An antinuclear antibody panel does not explain basal emphysema with this history.",
    "id": 154
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 66-year-old man is discharged after a COPD exacerbation that required admission. Which intervention started shortly after discharge reduces readmission and mortality?",
    "options": {
      "A": "Pulmonary rehabilitation begun within four weeks of discharge, alongside updated inhaler therapy",
      "B": "Long-term azithromycin begun in all patients regardless of smoking status, to prevent every future exacerbation",
      "C": "A six-month course of oral prednisone at low dose to prevent recurrence",
      "D": "Routine home theophylline therapy with weekly serum level monitoring"
    },
    "answer": "A",
    "explanation": "Pulmonary rehabilitation started within four weeks after hospitalization lowers readmission and mortality and improves exercise capacity. Azithromycin is reserved for selected former smokers who keep exacerbating, with attention to hearing and QT interval. Prolonged oral prednisone causes myopathy, infection and bone loss without benefit. Theophylline has a narrow therapeutic window and is not routine.",
    "id": 155
  },
  {
    "domain": "chronic_disease",
    "chapter": 17,
    "question": "A 63-year-old man with COPD and a coronary stent asks whether his metoprolol should be stopped because of his lung disease. What is the best advice?",
    "options": {
      "A": "Switch to a nonselective agent, because it is better tolerated in obstructive lung disease",
      "B": "Stop the beta-blocker and use a calcium channel blocker for rate control in all cases",
      "C": "Continue the cardioselective beta-blocker, since it is safe in COPD and benefits his heart",
      "D": "Reduce the dose by half, since beta-blockers worsen the FEV1 in most patients"
    },
    "answer": "C",
    "explanation": "Cardioselective beta-blockers do not worsen outcomes in COPD and reduce cardiac events in those with coronary disease or heart failure, so withholding them is a mistake. Nonselective agents are the ones that can provoke bronchospasm. Replacing the drug with a calcium channel blocker gives up proven benefit. Beta-blockers do not meaningfully reduce FEV1 in most COPD patients.",
    "id": 156
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 63-year-old man has HFrEF with an ejection fraction of 28 percent and NYHA class II symptoms. He takes lisinopril and metoprolol succinate. Which addition most reduces death and hospitalization?",
    "options": {
      "A": "Digoxin, to improve contractility and help control his resting heart rate, with serial levels every three months",
      "B": "Diltiazem, to lower blood pressure and heart rate beyond what the beta-blocker provides",
      "C": "Dapagliflozin together with a mineralocorticoid receptor antagonist, if potassium and kidney function allow",
      "D": "Amlodipine, to treat his remaining blood pressure elevation and reduce afterload"
    },
    "answer": "C",
    "explanation": "Mineralocorticoid antagonists and SGLT2 inhibitors each reduce death and heart failure hospitalization in reduced ejection fraction, and both are part of the four-drug foundation. Digoxin may lower admissions in some but does not improve survival. Diltiazem and other nondihydropyridine calcium channel blockers worsen outcomes with a low ejection fraction. Amlodipine is neutral for outcomes and does not substitute for the proven drug classes.",
    "id": 157
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 55-year-old woman with HFrEF is taking enalapril and is switched to sacubitril-valsartan. When should the first dose be given after the last dose of the ACE inhibitor?",
    "options": {
      "A": "Immediately, because the two drugs may be taken together without any interval",
      "B": "After 36 hours, to reduce the risk of angioedema from combined use",
      "C": "After seven days, once the ACE inhibitor has been fully cleared",
      "D": "After four hours, matching the usual interval used when switching between ARB agents"
    },
    "answer": "B",
    "explanation": "Neprilysin inhibition together with ACE inhibition increases bradykinin and angioedema risk, so a washout of at least 36 hours is required. Giving both simultaneously risks angioedema. A seven-day wait is unnecessarily long and leaves the patient without therapy. A four-hour gap applies to nothing relevant and is too short for this switch.",
    "id": 158
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 68-year-old man with HFrEF has an ejection fraction of 30 percent after four months of optimized therapy, NYHA class II, a QRS of 110 ms and sinus rhythm. Which device is indicated?",
    "options": {
      "A": "Cardiac resynchronization therapy alone, since his ejection fraction is below thirty-five percent",
      "B": "No device, because his ejection fraction is above the threshold for any therapy",
      "C": "Permanent pacemaker, because heart failure patients commonly develop symptomatic bradycardia",
      "D": "Implantable cardioverter-defibrillator for primary prevention of sudden death"
    },
    "answer": "D",
    "explanation": "An ejection fraction of 35 percent or less after at least three months of therapy with NYHA class II to III symptoms and a good expected survival meets criteria for a primary prevention defibrillator. Resynchronization needs a wide QRS, typically 150 ms or more with left bundle branch block, which he lacks. Pacemakers are for bradycardia. His ejection fraction is below the threshold, so no device is incorrect.",
    "id": 159
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 72-year-old woman with obesity, hypertension and atrial fibrillation has dyspnea, edema and an ejection fraction of 60 percent with elevated filling pressures. Which medication is most appropriate to add?",
    "options": {
      "A": "Empagliflozin, which reduces heart failure hospitalization in preserved ejection fraction",
      "B": "Metoprolol succinate at a high dose, to improve survival in preserved ejection fraction and reduce admissions",
      "C": "Diltiazem, to improve diastolic relaxation and lower her resting heart rate",
      "D": "Digoxin loading, to improve contractility and relieve her dyspnea"
    },
    "answer": "A",
    "explanation": "SGLT2 inhibitors lower the composite of cardiovascular death and heart failure hospitalization in preserved ejection fraction. High-dose beta-blockers have not been shown to improve outcomes here and may worsen exercise tolerance. Diltiazem can be used for rate control in atrial fibrillation with preserved ejection fraction but is not a heart failure therapy. Digoxin does not address the main problem, which is elevated filling pressure and comorbidity.",
    "id": 160
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 60-year-old man with stable angina uses sublingual nitroglycerin. He took tadalafil for erectile dysfunction yesterday afternoon and now has chest pain. What is the safest advice?",
    "options": {
      "A": "Take nitroglycerin now, since the tadalafil dose was taken more than twelve hours ago",
      "B": "Avoid nitroglycerin because tadalafil may cause severe hypotension within forty-eight hours, and call emergency services",
      "C": "Take two nitroglycerin tablets together, to overcome the vasodilator effect of tadalafil",
      "D": "Take a double dose of aspirin and wait thirty minutes before deciding about other treatment"
    },
    "answer": "B",
    "explanation": "Nitrates are contraindicated within 48 hours of tadalafil, and 24 hours of sildenafil, because of profound hypotension, so he should call emergency services with chest pain. Taking nitroglycerin because twelve hours have passed ignores the longer window for tadalafil. Doubling the nitrate adds danger. Aspirin may be given for suspected infarction, but waiting thirty minutes at home is unsafe.",
    "id": 161
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 66-year-old man had a stent two years ago, takes aspirin, atorvastatin 20 mg and metoprolol, and has an LDL cholesterol of 88 mg/dL and an ejection fraction of 55 percent. What is the best change?",
    "options": {
      "A": "Replace aspirin with warfarin to lower the risk of a second event",
      "B": "Stop the statin because his coronary disease has been stable for more than two years",
      "C": "Increase atorvastatin to a high-intensity dose, and add ezetimibe if LDL remains at or above 70 mg/dL",
      "D": "Add a fibrate to the current statin to lower triglycerides and improve outcomes"
    },
    "answer": "C",
    "explanation": "Patients with chronic coronary disease need a high-intensity statin with an LDL below 70 mg/dL, adding ezetimibe if not reached. Stopping the statin removes proven protection. Warfarin does not replace antiplatelet therapy in stable disease and raises bleeding risk. Fibrates added to statins have not reduced cardiovascular events and are not first-line for this problem.",
    "id": 162
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 59-year-old woman with newly diagnosed HFrEF has a potassium of 5.4 mEq/L and eGFR of 55 mL/min/1.73 m². Her physician wants to start a mineralocorticoid receptor antagonist. What is the best approach?",
    "options": {
      "A": "Defer the antagonist until potassium is below 5.0 mEq/L, and review diet and interacting drugs",
      "B": "Start eplerenone and add a potassium supplement to prevent low levels",
      "C": "Start spironolactone 50 mg daily and recheck the potassium in one month, with no change to other drugs",
      "D": "Never use a mineralocorticoid antagonist in any patient with chronic kidney disease"
    },
    "answer": "A",
    "explanation": "Initiation requires a potassium below 5.0 mEq/L and an eGFR above 30, so with a level of 5.4 the sensible step is to correct hyperkalemia and revisit the drug. Starting a high dose with delayed monitoring risks dangerous hyperkalemia. Adding a potassium supplement to a patient who is already high is hazardous. Chronic kidney disease with an eGFR above 30 is not an absolute contraindication.",
    "id": 163
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 70-year-old woman with a body mass index of 38 has dyspnea and edema. Her NT-proBNP is 90 pg/mL and echocardiography is normal. What does this most likely indicate?",
    "options": {
      "A": "Heart failure is definitively excluded, because natriuretic peptide levels are never affected by body weight",
      "B": "Severe heart failure is present, because the peptide level is lower than expected",
      "C": "Pulmonary embolism is the only possible cause of her dyspnea and edema",
      "D": "Heart failure is unlikely, and the physician should look for noncardiac causes of dyspnea and edema"
    },
    "answer": "D",
    "explanation": "A low natriuretic peptide with a normal echocardiogram makes heart failure unlikely, even allowing that obesity lowers the level, so other causes such as venous insufficiency, obesity, lung disease or medications should be pursued. Saying heart failure is excluded on the peptide alone misstates the reasoning. A low level does not indicate severe disease. Pulmonary embolism is one possibility among many and is not the only one.",
    "id": 164
  },
  {
    "domain": "chronic_disease",
    "chapter": 18,
    "question": "A 57-year-old man with chronic coronary disease and an ejection fraction of 62 percent had a myocardial infarction 18 months ago and has no angina or arrhythmia. What is true about his beta-blocker?",
    "options": {
      "A": "It must be continued for life, since stopping it increases mortality in all post-infarction patients",
      "B": "It should be increased to the maximum dose, to prevent a second infarction",
      "C": "Long-term continuation beyond one year is not clearly required without another indication",
      "D": "It should be replaced with an ACE inhibitor, which is always superior for this purpose"
    },
    "answer": "C",
    "explanation": "The 2023 chronic coronary disease guideline does not recommend indefinite beta-blockade in patients with preserved ejection fraction more than a year after infarction who lack angina, arrhythmia or hypertension needing it, so reassessment is reasonable. Lifelong therapy in all patients is not supported. Maximizing the dose adds no benefit and may add side effects. An ACE inhibitor is not a replacement because it has different indications.",
    "id": 165
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 70-year-old man with hypertension and atrial fibrillation has no prior stroke, diabetes or heart failure. He is hemodynamically stable. What is his CHA2DS2-VASc score and what should be done?",
    "options": {
      "A": "Score of 2, and an oral anticoagulant should be started",
      "B": "Score of 1, and aspirin alone is sufficient for stroke prevention",
      "C": "Score of 0, and no antithrombotic therapy is needed at this time",
      "D": "Score of 3, and a left atrial appendage occlusion should be arranged immediately"
    },
    "answer": "A",
    "explanation": "He scores one for hypertension and one for age 65 to 74, giving 2, which meets the threshold for oral anticoagulation in men. A score of 1 and aspirin alone is wrong on both the arithmetic and the therapy, since aspirin is not an adequate substitute. A score of 0 ignores two risk factors. Appendage occlusion is for those who cannot take long-term anticoagulants, not a first step.",
    "id": 166
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "An 82-year-old woman weighing 56 kg, with a serum creatinine of 1.0 mg/dL, is starting apixaban for atrial fibrillation. Which dose is correct?",
    "options": {
      "A": "5 mg twice daily, since her kidney function is normal and she is under eighty years old",
      "B": "2.5 mg once daily, since she is elderly and small",
      "C": "10 mg twice daily for one week, then 5 mg twice daily",
      "D": "2.5 mg twice daily, because she meets two dose-reduction criteria"
    },
    "answer": "D",
    "explanation": "Apixaban is reduced to 2.5 mg twice daily when two of three criteria are present: age 80 or older, weight 60 kg or less, and creatinine 1.5 mg/dL or more, and she meets age and weight. Full dosing ignores those criteria. A once-daily schedule is not an approved apixaban regimen for this indication. The 10 mg loading regimen is for treating venous thromboembolism, not atrial fibrillation.",
    "id": 167
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 64-year-old man has atrial fibrillation and a mechanical mitral valve. Which anticoagulant is appropriate?",
    "options": {
      "A": "Rivaroxaban 20 mg daily, because direct oral anticoagulants are preferred in all patients with atrial fibrillation",
      "B": "Warfarin with an INR goal of 2.5 to 3.5, since direct anticoagulants are contraindicated with mechanical valves",
      "C": "Apixaban 5 mg twice daily, combined with daily low-dose aspirin for extra protection",
      "D": "Aspirin alone, since mechanical valves provide protection from clot formation"
    },
    "answer": "B",
    "explanation": "Mechanical valves require warfarin, because direct oral anticoagulants showed more thromboembolism and bleeding in this setting, and mitral position calls for a higher INR target. Rivaroxaban and apixaban are not appropriate despite their general preference. Aspirin alone does not prevent valve thrombosis or stroke here. Valves themselves create thrombosis risk and do not protect against it.",
    "id": 168
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 58-year-old man with new persistent atrial fibrillation, ejection fraction 30 percent, and a resting rate of 125 needs rate control. Which agent should be avoided?",
    "options": {
      "A": "Digoxin, which is acceptable and may help in heart failure",
      "B": "Metoprolol succinate, an evidence-based agent in reduced ejection fraction",
      "C": "Diltiazem, because of its negative inotropic effect in reduced ejection fraction",
      "D": "Carvedilol, which has proven benefit in heart failure with reduced ejection fraction"
    },
    "answer": "C",
    "explanation": "Nondihydropyridine calcium channel blockers such as diltiazem and verapamil depress contractility and can worsen heart failure with reduced ejection fraction, so they are avoided. Digoxin is an acceptable adjunct for rate control in heart failure. Metoprolol succinate and carvedilol are evidence-based beta-blockers that both control rate and improve outcomes in reduced ejection fraction.",
    "id": 169
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 60-year-old woman has atrial fibrillation of unknown onset, a stable rhythm, and a CHA2DS2-VASc score of 3. She has not been anticoagulated. Which approach to cardioversion is correct?",
    "options": {
      "A": "Immediate electrical cardioversion in the office, with anticoagulation started afterward if tolerated",
      "B": "Cardioversion after three weeks of therapeutic anticoagulation, or after a transesophageal echocardiogram excludes thrombus",
      "C": "Cardioversion after a single dose of aspirin, since the rhythm is probably recent",
      "D": "Rate control only, as cardioversion is contraindicated in patients with a score over two"
    },
    "answer": "B",
    "explanation": "When duration is 48 hours or more or unknown, atrial thrombus must be excluded by three weeks of anticoagulation or by transesophageal imaging before cardioversion, and anticoagulation continues for at least four weeks afterward. Immediate cardioversion without protection risks stroke in a stable patient. Aspirin does not provide adequate protection. A higher score is not a contraindication to cardioversion; it is a reason to anticoagulate.",
    "id": 170
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 66-year-old man with prior myocardial infarction and an ejection fraction of 40 percent has recurrent symptomatic atrial fibrillation. Which antiarrhythmic drug is contraindicated?",
    "options": {
      "A": "Amiodarone, which can be used in structural heart disease with monitoring",
      "B": "Dofetilide, which may be started under inpatient monitoring of the QT interval",
      "C": "Catheter ablation, which is a reasonable option rather than a drug contraindication",
      "D": "Flecainide, because of proarrhythmic risk in patients with prior infarction"
    },
    "answer": "D",
    "explanation": "Class IC drugs such as flecainide and propafenone increased mortality in patients with prior infarction in the CAST trial and are avoided in coronary disease and structural heart disease. Amiodarone and dofetilide are used in structural disease with monitoring. Ablation is a procedure and a reasonable choice, not a drug and not contraindicated here.",
    "id": 171
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 74-year-old woman on rivaroxaban for atrial fibrillation is scheduled for a colonoscopy with polypectomy. Her creatinine clearance is 70 mL/min. What is the best management?",
    "options": {
      "A": "Stop rivaroxaban one to two days before, without heparin bridging, and restart after hemostasis",
      "B": "Continue rivaroxaban unchanged, since bleeding risk is acceptable during polypectomy",
      "C": "Stop rivaroxaban seven days before and bridge with enoxaparin until the procedure, then restart it the next day",
      "D": "Switch to aspirin for the week before the procedure and resume afterward"
    },
    "answer": "A",
    "explanation": "For a procedure with meaningful bleeding risk, a direct oral anticoagulant is held for a short period, usually one to two days, and no bridging is needed given its rapid offset. Continuing unchanged raises bleeding risk with polypectomy. A seven-day hold with heparin bridging is for warfarin in special cases and adds bleeding. Aspirin is not an adequate substitute and adds bleeding risk.",
    "id": 172
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 45-year-old man has a rapid, irregular, wide-complex tachycardia at 220 beats per minute and a delta wave on a prior ECG. He is hemodynamically stable. Which drug should be avoided?",
    "options": {
      "A": "Intravenous procainamide, which slows conduction over the accessory pathway",
      "B": "Synchronized electrical cardioversion if his condition deteriorates or he becomes unstable",
      "C": "Intravenous diltiazem, which may accelerate conduction through the accessory pathway",
      "D": "Urgent referral to an emergency department for monitored treatment"
    },
    "answer": "C",
    "explanation": "In pre-excited atrial fibrillation, atrioventricular nodal blockers can shunt conduction down the accessory pathway and trigger ventricular fibrillation, so diltiazem, verapamil, digoxin, beta-blockers and adenosine are avoided. Procainamide slows accessory pathway conduction and is appropriate. Cardioversion is the answer for instability. Emergency referral is correct for monitored treatment.",
    "id": 173
  },
  {
    "domain": "chronic_disease",
    "chapter": 19,
    "question": "A 77-year-old man with atrial fibrillation and a CHA2DS2-VASc score of 4 falls occasionally. His family asks that anticoagulation be stopped to prevent bleeding. What is the best response?",
    "options": {
      "A": "Stop the anticoagulant and substitute aspirin, since aspirin is safer in patients who fall",
      "B": "Reduce the dose by half to lower bleeding risk while retaining some protection",
      "C": "Stop anticoagulation until the falls have fully resolved for at least a year",
      "D": "Continue anticoagulation in most patients, address fall risk and modifiable bleeding factors, and review regularly"
    },
    "answer": "D",
    "explanation": "The stroke risk in a patient with a score of 4 generally outweighs the bleeding risk from falls, so therapy continues while falls, blood pressure, alcohol and interacting drugs are addressed. Aspirin offers little protection and similar bleeding risk. Arbitrary dose reduction removes protection without evidence of benefit. Waiting a year without anticoagulation exposes him to a high stroke risk.",
    "id": 174
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 45-year-old woman has fatigue and a TSH of 6.4 mIU/L with a normal free T4 on a single test. She has no goiter and takes no medications. What is the best next step?",
    "options": {
      "A": "Start levothyroxine 100 mcg daily and recheck the TSH in six weeks",
      "B": "Order a thyroid radioiodine uptake scan to establish the underlying cause",
      "C": "Repeat the TSH with free T4 and TPO antibodies in two to three months",
      "D": "Refer her urgently to an endocrinologist for evaluation of possible thyroid cancer"
    },
    "answer": "C",
    "explanation": "A mildly elevated TSH with normal free T4 may normalize on repeat testing, so confirmation with a repeat and antibodies comes before treatment. Starting full-dose levothyroxine on a single borderline value risks unnecessary lifelong therapy. Radioiodine uptake scanning is a test for hyperthyroidism, not for hypothyroidism. Urgent referral for cancer is not warranted without a nodule or other concerning features.",
    "id": 175
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 74-year-old man with coronary artery disease has a confirmed TSH of 24 mIU/L and a low free T4. Which levothyroxine plan is best?",
    "options": {
      "A": "Begin full replacement at 1.6 mcg/kg daily to correct the deficiency quickly",
      "B": "Begin 25 to 50 mcg daily and increase gradually every six to eight weeks",
      "C": "Begin liothyronine 25 mcg daily because it acts faster than levothyroxine",
      "D": "Delay therapy until symptoms of angina appear, then start a low dose"
    },
    "answer": "B",
    "explanation": "Older patients and those with coronary disease start low and increase slowly because a sudden rise in metabolic demand can provoke angina or arrhythmia, with TSH checked every six to eight weeks. Full replacement from the start risks cardiac events. Liothyronine has a short half-life and larger swings and is not first-line. Waiting for angina is inappropriate and leaves overt hypothyroidism untreated.",
    "id": 176
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 32-year-old woman taking levothyroxine 88 mcg daily with a stable TSH of 1.8 mIU/L finds she is five weeks pregnant. What should be done now?",
    "options": {
      "A": "Continue the same dose and check the TSH after delivery, since levothyroxine needs do not change",
      "B": "Stop levothyroxine for the first trimester because of fetal safety concerns",
      "C": "Switch to desiccated thyroid extract, which is more physiologic during pregnancy",
      "D": "Increase the weekly dose by about 25 to 30 percent and check the TSH in four weeks"
    },
    "answer": "D",
    "explanation": "Requirements rise early in pregnancy because of higher binding globulin and fetal dependence on maternal hormone, so the dose is increased promptly and the TSH is checked about every four weeks. Continuing the same dose risks maternal hypothyroidism and harm to the fetal brain. Stopping the drug is dangerous. Desiccated extract is not recommended and has variable content.",
    "id": 177
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 28-year-old woman has a TSH below 0.01, a high free T4, a diffuse goiter, and positive TSH receptor antibodies. She is not pregnant and has no eye disease. What is the best first-line drug?",
    "options": {
      "A": "Methimazole, with a beta-blocker for symptoms and counseling about agranulocytosis",
      "B": "Levothyroxine, to suppress the autoimmune stimulation of the thyroid",
      "C": "Prednisone for six weeks, to suppress the thyroid inflammation and reduce the autoimmune antibody levels",
      "D": "Propylthiouracil, because it has the lowest risk of liver injury"
    },
    "answer": "A",
    "explanation": "Methimazole is the preferred antithyroid drug outside the first trimester and in non-pregnant patients, and the beta-blocker controls adrenergic symptoms while hormone levels fall; patients must report fever or sore throat. Propylthiouracil carries a higher risk of severe liver failure. Levothyroxine would add hormone to a state of excess. Prednisone is used for subacute thyroiditis pain, not for Graves disease.",
    "id": 178
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 26-year-old woman at eight weeks of gestation is diagnosed with Graves disease and has a free T4 well above normal. Which treatment is preferred now?",
    "options": {
      "A": "Radioactive iodine ablation, since a single dose gives a definitive cure of the overactive gland",
      "B": "Methimazole, as it is the best tolerated drug in the first trimester",
      "C": "Propylthiouracil in the first trimester, switching to methimazole later in pregnancy",
      "D": "No treatment until delivery, because antithyroid drugs are unsafe in all trimesters"
    },
    "answer": "C",
    "explanation": "Methimazole is linked to birth defects during organogenesis, so propylthiouracil is used in the first trimester and the patient is generally switched afterward to limit liver toxicity. Radioiodine destroys fetal thyroid tissue and is contraindicated. Methimazole in early pregnancy is the drug to avoid. Leaving hyperthyroidism untreated risks miscarriage, preeclampsia and heart failure.",
    "id": 179
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 38-year-old man taking methimazole for Graves disease calls with a fever of 38.9 C and sore throat. What is the best advice?",
    "options": {
      "A": "Take acetaminophen and call again if symptoms persist beyond five days, then rest and drink fluids at home",
      "B": "Double the methimazole dose to control the thyrotoxic fever",
      "C": "Continue methimazole and begin a course of oral antibiotics for pharyngitis",
      "D": "Stop methimazole and obtain a complete blood count with white cell differential promptly"
    },
    "answer": "D",
    "explanation": "Fever and sore throat in a patient on a thionamide suggest agranulocytosis, which is rare but dangerous, so the drug is stopped and the white count checked at once. Waiting days risks overwhelming infection. Doubling the dose worsens the possible toxicity. Antibiotics without stopping the drug and checking the count miss the underlying cause.",
    "id": 180
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 70-year-old woman has a TSH of 0.05 mIU/L, normal free T4 and T3, and atrial fibrillation on two separate tests two months apart. She takes no thyroid medications. What is the most appropriate approach?",
    "options": {
      "A": "Observe annually, since subclinical hyperthyroidism never needs treatment in older adults",
      "B": "Evaluate the cause and treat, because TSH below 0.1 with atrial fibrillation carries cardiovascular risk",
      "C": "Order a repeat TSH only if she develops symptoms of weight loss",
      "D": "Start levothyroxine to raise the TSH back into the reference range"
    },
    "answer": "B",
    "explanation": "A persistently suppressed TSH below 0.1 in an older adult with atrial fibrillation raises cardiovascular and bone risk, so the cause is evaluated, for example with an uptake scan for nodular disease, and treatment is recommended. Annual observation underestimates the risk in this setting. Waiting for symptoms is unreliable. Levothyroxine would add hormone to a state of excess.",
    "id": 181
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 35-year-old woman three months postpartum has palpitations and weight loss. TSH is suppressed, free T4 is mildly raised, and she has a nontender small goiter. Radioiodine uptake is low. What is the best treatment?",
    "options": {
      "A": "A beta-blocker for symptoms, with monitoring for later hypothyroidism",
      "B": "Methimazole for twelve months to suppress thyroid hormone synthesis",
      "C": "Radioiodine ablation to give a definitive cure of her thyroid disease",
      "D": "Total thyroidectomy after the hormone levels have been normalized"
    },
    "answer": "A",
    "explanation": "Postpartum thyroiditis is a painless destructive process with low uptake, so hormone leaks rather than being overproduced, and a beta-blocker relieves symptoms while the hyperthyroid phase resolves, often followed by a hypothyroid phase. Antithyroid drugs do not work because synthesis is not increased. Radioiodine will not work with low uptake. Surgery is excessive for a self-limited condition.",
    "id": 182
  },
  {
    "domain": "chronic_disease",
    "chapter": 20,
    "question": "A 52-year-old woman with a recent TSH of 9.8 mIU/L, normal free T4, positive TPO antibodies and fatigue asks about treatment. What is the best response?",
    "options": {
      "A": "Observe without treatment, because only a TSH above 20 warrants levothyroxine",
      "B": "Order thyroid ultrasound and fine-needle aspiration of the gland",
      "C": "Treat with liothyronine alone, because it works more quickly than levothyroxine",
      "D": "Treat with levothyroxine, since positive antibodies and symptoms support therapy at this level, after confirming with a repeat"
    },
    "answer": "D",
    "explanation": "After a confirmatory repeat, a TSH near 10 with symptoms and positive TPO antibodies supports treatment because of the likelihood of progression to overt disease. A threshold of 20 is not used. Liothyronine alone is not recommended for hypothyroidism. Ultrasound and aspiration are for nodules, and no nodule is described.",
    "id": 183
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 36-year-old woman has a PHQ-9 score of 17 and has lost interest in her job and children for 6 weeks. She reports no prior manic episodes, her TSH is normal, and she wants treatment. Which is the most appropriate initial plan?",
    "options": {
      "A": "Begin lithium and add an antidepressant only after the serum lithium level reaches steady state in two weeks",
      "B": "Prescribe lorazepam daily for two months and review her symptoms only if they worsen",
      "C": "Start escitalopram and refer for cognitive behavioral therapy, with a recheck of the PHQ-9 in 4 weeks",
      "D": "Recommend exercise and sleep hygiene alone, with a return visit in six months to reassess"
    },
    "answer": "C",
    "explanation": "A PHQ-9 of 17 is moderately severe depression, for which an SSRI combined with psychotherapy and a measured follow-up at 4 weeks is the standard first step. Daily lorazepam does not treat depression and carries dependence and sedation risks. Lithium is a specialist option for bipolar disorder or augmentation, not initial monotherapy in unipolar depression. Lifestyle measures alone with a six-month wait are inadequate for moderately severe symptoms, which need active treatment and early follow-up.",
    "id": 184
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 22-year-old man with a PHQ-9 of 19 asks for medication. He reports that last year he slept 3 hours nightly for a week, felt unusually energetic and spent his savings. What is the best next step?",
    "options": {
      "A": "Start sertraline at the usual dose and reassess his symptoms after a full eight weeks of treatment",
      "B": "Start bupropion and counsel him to stop it if he becomes irritable",
      "C": "Treat as unipolar depression, but give a prescription for a benzodiazepine for sleep",
      "D": "Refer to psychiatry for likely bipolar disorder rather than beginning an antidepressant alone"
    },
    "answer": "D",
    "explanation": "The week of reduced need for sleep, elevated energy and reckless spending is a probable hypomanic or manic episode, so antidepressant monotherapy risks a switch to mania. Sertraline alone and bupropion alone both expose him to that risk, and waiting eight weeks adds danger. Adding a benzodiazepine for sleep does not address mood instability and does not make the antidepressant safe.",
    "id": 185
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 68-year-old man with a sodium level of 140 mEq/L starts citalopram for depression. His other medications include hydrochlorothiazide and ibuprofen. Which monitoring step is most appropriate in the first month?",
    "options": {
      "A": "Repeat the sodium level within two to four weeks and review the need for ibuprofen",
      "B": "Check a hepatitis panel at week one and every month while on any SSRI",
      "C": "Order a baseline bone density scan and repeat it annually while he takes the drug long term",
      "D": "Obtain a serum lithium level two weeks after the first dose is taken"
    },
    "answer": "A",
    "explanation": "Older adults on diuretics are at higher risk for SSRI-induced hyponatremia, and the NSAID adds gastrointestinal bleeding risk with an SSRI, so a repeat sodium and a review of the NSAID are appropriate. Routine hepatitis testing is not part of SSRI monitoring. Bone density scans are unrelated to starting citalopram. A lithium level is meaningless because he is not taking lithium.",
    "id": 186
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 41-year-old woman has taken sertraline 100 mg for 6 weeks. Her PHQ-9 fell from 20 to 14, she takes it daily, and side effects are mild. What is the best next step?",
    "options": {
      "A": "Stop sertraline and start a monoamine oxidase inhibitor the following day",
      "B": "Increase sertraline to 150 mg and reassess in about four weeks",
      "C": "Declare treatment failure and refer immediately for electroconvulsive therapy",
      "D": "Continue the same dose unchanged for another full year before making any changes"
    },
    "answer": "B",
    "explanation": "A 30 percent improvement is a partial response on a tolerated, adherent regimen with room to raise the dose, so optimizing the dose is the next step. Starting an MAO inhibitor the day after stopping an SSRI risks serotonin syndrome and requires a washout. Electroconvulsive therapy is reserved for severe or resistant disease, not a partial response. Waiting a year without change leaves a patient symptomatic.",
    "id": 187
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 29-year-old woman with generalized anxiety (GAD-7 of 16) asks for alprazolam because her friend takes it. Which is the best management?",
    "options": {
      "A": "Prescribe alprazolam daily for six months, to be tapered only if side effects appear",
      "B": "Advise caffeine and alcohol to relax, and schedule a visit only if the worry persists",
      "C": "Offer cognitive behavioral therapy and an SSRI, reserving any benzodiazepine for a short, defined bridge",
      "D": "Start amitriptyline at 150 mg nightly as first-line therapy for anxiety"
    },
    "answer": "C",
    "explanation": "Cognitive behavioral therapy and an SSRI or SNRI are first-line for generalized anxiety, and a benzodiazepine, if used at all, is a brief bridge with a stop date. Daily alprazolam for months invites tolerance and dependence. Recommending alcohol and caffeine worsens anxiety and sleep. A tricyclic at a high starting dose is poorly tolerated and risky in overdose, and it is not first-line.",
    "id": 188
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 78-year-old woman with depression needs an antidepressant. She has a history of falls and takes warfarin. Which choice is the most suitable?",
    "options": {
      "A": "Sertraline or escitalopram at a low dose, with a sodium check and bleeding precautions",
      "B": "Amitriptyline 75 mg nightly, because it also helps her sleep problems",
      "C": "Citalopram 40 mg daily, because higher doses work faster in older adults",
      "D": "Paroxetine 20 mg daily, because it has the lowest side effect profile in older adults overall"
    },
    "answer": "A",
    "explanation": "Sertraline or escitalopram at low doses are preferred in older adults, with attention to hyponatremia and bleeding risk with warfarin. Paroxetine is strongly anticholinergic and on the Beers list. Amitriptyline is a tertiary tricyclic that causes sedation, falls and orthostasis, and should be avoided. Citalopram above 20 mg after age 60 raises the risk of QT prolongation.",
    "id": 189
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 55-year-old man in remission after his second depressive episode has been on escitalopram for 3 months and wants to stop. What is the best advice?",
    "options": {
      "A": "Continue only if his PHQ-9 rises above 20 at any later visit",
      "B": "Stop immediately without tapering, since remission means the drug is no longer necessary for him",
      "C": "Switch to a benzodiazepine as safer maintenance therapy for the coming year",
      "D": "Continue treatment for at least 6 to 12 months, and consider longer given recurrent episodes"
    },
    "answer": "D",
    "explanation": "Two or more episodes carry a high relapse risk, so continuing for at least 6 to 12 months and often longer is advised. Abrupt cessation risks discontinuation symptoms and relapse. Benzodiazepines are not maintenance therapy for depression and carry dependence risks. Waiting for a score above 20 allows severe relapse before acting.",
    "id": 190
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A pregnant woman in her first trimester has recurrent moderate depression and stopped her medication, which was paroxetine, after learning she was pregnant. She is now relapsing. Which is the most reasonable approach?",
    "options": {
      "A": "Restart paroxetine at the highest dose, since fetal risk from relapse is minimal",
      "B": "Offer psychotherapy and consider sertraline, which has the most reassuring pregnancy and lactation data",
      "C": "Prescribe valproate to stabilize mood during the pregnancy and then reassess after the first trimester ends",
      "D": "Withhold all treatment until delivery because every antidepressant is contraindicated"
    },
    "answer": "B",
    "explanation": "Sertraline has the most reassuring safety data in pregnancy and breastfeeding, and combined with therapy it treats relapse. Paroxetine is generally avoided in early pregnancy because of a link with cardiac malformations. Withholding all treatment ignores the risks of untreated depression, since antidepressants are not categorically contraindicated. Valproate is a known teratogen and is not a treatment for unipolar depression.",
    "id": 191
  },
  {
    "domain": "chronic_disease",
    "chapter": 21,
    "question": "A 15-year-old girl with moderate depression (PHQ-A score of 15) and no suicidal ideation is ready to start medication. Which is the best first-line drug?",
    "options": {
      "A": "Fluoxetine, along with weekly contact in the first month and cognitive behavioral therapy",
      "B": "Bupropion at 450 mg, since it is the only drug approved for adolescents",
      "C": "Amitriptyline, because tricyclics have the strongest adolescent trial evidence available in practice today",
      "D": "Lorazepam daily, since anxiety is commonly present alongside her mood symptoms"
    },
    "answer": "A",
    "explanation": "Fluoxetine has the strongest evidence and FDA approval in adolescents, and the boxed warning calls for close early follow-up alongside psychotherapy. Bupropion is not approved for adolescent depression and 450 mg is the adult maximum. Tricyclics lack efficacy in adolescents and are dangerous in overdose. Daily lorazepam does not treat depression and risks dependence.",
    "id": 192
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 57-year-old woman has chronic knee osteoarthritis, hypertension and stage 3 chronic kidney disease, with pain of 6 out of 10. Which initial regimen is most appropriate?",
    "options": {
      "A": "Oral naproxen 500 mg twice daily plus extended-release oxycodone at bedtime for severe flares",
      "B": "Gabapentin 3,600 mg daily as the only treatment, with no exercise program",
      "C": "Topical diclofenac gel, acetaminophen, supervised exercise and a weight loss plan",
      "D": "Daily tramadol as monotherapy, with imaging repeated every three months"
    },
    "answer": "C",
    "explanation": "Topical NSAIDs, acetaminophen, exercise and weight loss form the nonopioid base for knee osteoarthritis and spare her kidneys and blood pressure. Oral naproxen can worsen kidney function and blood pressure, and adding extended-release oxycodone makes things riskier. Gabapentin at a high dose treats neuropathic pain and needs renal adjustment, so it is not the right monotherapy here. Tramadol is not a first-line therapy and repeated imaging does not change management.",
    "id": 193
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 45-year-old man starting opioids after a motor vehicle injury has never taken them before. Which prescribing approach is consistent with CDC guidance?",
    "options": {
      "A": "Immediate-release opioid at the lowest effective dose, with reassessment within 1 to 4 weeks",
      "B": "Extended-release opioid at a high dose to avoid frequent refill requests and repeated clinic visits each month",
      "C": "Opioid plus benzodiazepine to improve his sleep during the first month",
      "D": "Open-ended refills with no planned follow-up until he calls for more"
    },
    "answer": "A",
    "explanation": "For opioid-naive patients, the guidance calls for immediate-release products at the lowest effective dose and early reassessment. Extended-release products at high doses are inappropriate for naive patients because they raise overdose risk. Combining an opioid with a benzodiazepine multiplies respiratory depression. Open-ended refills without follow-up fail the monitoring requirement.",
    "id": 194
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 62-year-old patient takes oxycodone 20 mg three times daily and hydrocodone 5 mg as needed, up to twice daily. Using standard conversion factors, approximately how many MME per day does the oxycodone alone provide?",
    "options": {
      "A": "60 MME per day, with no added risk beyond the standard counseling",
      "B": "120 MME per day, which mandates immediate and complete cessation of the drug in every patient",
      "C": "30 MME per day, which is below the level at which naloxone is considered",
      "D": "90 MME per day, which calls for naloxone and careful reassessment of benefit and harm"
    },
    "answer": "D",
    "explanation": "Oxycodone 20 mg three times daily is 60 mg of oxycodone, and multiplying by the 1.5 conversion factor gives 90 MME per day, a level that calls for naloxone and reevaluation. Sixty and thirty reflect missing the conversion factor. One hundred twenty overstates the total and, in any case, abrupt complete cessation is not the guidance at any dose.",
    "id": 195
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 66-year-old woman has taken opioids for 8 years at 120 MME per day with falls and little functional benefit, and she agrees to reduce them. What taper schedule is recommended?",
    "options": {
      "A": "Stop all opioids today to avoid prolonging exposure and the risk of dependence",
      "B": "Reduce by roughly 10 percent of the dose per month, with a pause if withdrawal is difficult",
      "C": "Reduce by half each week until she reaches zero, regardless of her symptoms or any withdrawal",
      "D": "Transfer her to a different prescriber who will continue the same dose"
    },
    "answer": "B",
    "explanation": "After long-term use, a taper of about 10 percent per month, slowed or paused as needed, is the guideline approach. Stopping abruptly risks withdrawal, uncontrolled pain and overdose from seeking drugs elsewhere. Halving the dose weekly is far too fast for someone on opioids for years. Transferring her to continue unchanged does nothing to address the falls or lack of benefit.",
    "id": 196
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 31-year-old man who injects heroin daily presents with a skin abscess and moderate withdrawal (COWS 14). He wants treatment. What is the best next step?",
    "options": {
      "A": "Wait until he completes a month of counseling before offering any medication",
      "B": "Start extended-release naltrexone today to block the effect of the drugs he uses, then follow up monthly",
      "C": "Refer him to detoxification alone and discharge him with no maintenance medication",
      "D": "Start buprenorphine-naloxone now, prescribe naloxone, and test for HIV and hepatitis C"
    },
    "answer": "D",
    "explanation": "He is in moderate withdrawal, which is the right window to begin buprenorphine, and offering naloxone and infection testing completes the approach. Requiring counseling first is a barrier that increases overdose risk. Naltrexone injection needs 7 to 10 opioid-free days and would cause precipitated withdrawal today. Detoxification alone has a high relapse rate and loss of tolerance, which raises overdose risk.",
    "id": 197
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "Which statement about buprenorphine prescribing is correct as of current federal law?",
    "options": {
      "A": "A clinician must hold a special waiver and is limited to 30 patients in the first year",
      "B": "It can be dispensed only by certified opioid treatment programs with daily observed dosing",
      "C": "Any clinician with a DEA registration that includes Schedule III may prescribe it for opioid use disorder",
      "D": "It may be prescribed only after the patient completes a residential treatment program"
    },
    "answer": "C",
    "explanation": "The 2023 MAT Act eliminated the X-waiver, so a standard DEA registration with Schedule III authority is enough. Patient caps and special waivers no longer apply. Dispensing only through opioid treatment programs describes methadone for OUD, not buprenorphine. Residential treatment is not a prerequisite for office-based buprenorphine.",
    "id": 198
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 29-year-old pregnant woman in her second trimester has opioid use disorder with ongoing fentanyl use. Which approach is recommended?",
    "options": {
      "A": "Buprenorphine or methadone maintenance, coordinated with obstetric and addiction care",
      "B": "Medically supervised withdrawal over two weeks, since both maintenance drugs harm the fetus",
      "C": "Extended-release naltrexone injection, since it has the most pregnancy safety data",
      "D": "Stop all treatment until delivery, then begin medication after the baby is born"
    },
    "answer": "A",
    "explanation": "Buprenorphine or methadone maintenance lowers relapse and improves obstetric outcomes, and neonatal withdrawal is manageable. Supervised withdrawal has high relapse rates, which expose the fetus to more risk. Naltrexone has limited pregnancy data and is not preferred. Delaying treatment until delivery leaves both patient and fetus exposed to illicit fentanyl.",
    "id": 199
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 50-year-old woman has widespread pain, fatigue and unrefreshing sleep for 8 months. Her examination, CBC, CRP and TSH are normal. Which approach has the best evidence?",
    "options": {
      "A": "Long-acting opioids, titrated upward until her pain falls below three out of ten",
      "B": "Graded aerobic exercise, cognitive behavioral therapy and duloxetine or pregabalin if medication is needed",
      "C": "Repeated epidural steroid injections every two months to treat the widespread pain",
      "D": "High-dose carisoprodol daily for muscle spasm, with imaging of the entire spine"
    },
    "answer": "B",
    "explanation": "Fibromyalgia responds to exercise, cognitive behavioral therapy, and drugs such as duloxetine and pregabalin. Opioids are not recommended for fibromyalgia and can worsen pain through hyperalgesia. Epidural injections target radicular pain and do not treat widespread pain. Carisoprodol has abuse potential and weak evidence, and spinal imaging is not indicated.",
    "id": 200
  },
  {
    "domain": "chronic_disease",
    "chapter": 22,
    "question": "A 35-year-old man has been abstinent from opioids for 10 days in residential treatment and wants a monthly injectable that blocks opioid effects. Which medication fits?",
    "options": {
      "A": "Methadone 40 mg daily dispensed directly from his primary care office",
      "B": "Extended-release naltrexone 380 mg given intramuscularly once every month",
      "C": "Buprenorphine sublingual tablets, taken immediately while he is still using opioids daily",
      "D": "Clonidine alone, continued for the next year as maintenance therapy"
    },
    "answer": "B",
    "explanation": "Extended-release naltrexone is the monthly opioid antagonist injection, and a 7 to 10 day opioid-free interval has been met. Methadone for OUD can only be dispensed through an opioid treatment program. Buprenorphine is a different class and, as worded here, would be started while he is still on opioids, which is not applicable to his stated preference. Clonidine treats withdrawal symptoms only and is not maintenance therapy.",
    "id": 201
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 64-year-old woman has bilateral knee pain with brief morning stiffness and bony enlargement. Radiographs show joint space narrowing, her BMI is 33, and she takes no NSAIDs. Which initial plan is best supported?",
    "options": {
      "A": "Glucosamine and chondroitin supplements with hyaluronic acid injections each month",
      "B": "Arthroscopic debridement of both knees, scheduled within the next two months for mechanical symptoms",
      "C": "Daily oral opioid therapy titrated to pain relief, with imaging repeated yearly",
      "D": "Supervised exercise, weight loss and topical diclofenac, adding oral NSAIDs if needed"
    },
    "answer": "D",
    "explanation": "Exercise, weight loss and topical NSAIDs are strongly recommended for knee osteoarthritis and carry little risk. Glucosamine, chondroitin and hyaluronic acid injections are recommended against by the current guideline. Arthroscopic debridement does not help degenerative knee disease. Opioids are not recommended for osteoarthritis and repeated imaging does not change management.",
    "id": 202
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 56-year-old man has his first episode of acute podagra. Joint fluid shows needle-shaped negatively birefringent crystals. His creatinine is 1.0 mg/dL. Which treatment is most appropriate for the flare?",
    "options": {
      "A": "Allopurinol 300 mg daily started immediately to lower his serum urate",
      "B": "Colchicine 1.2 mg followed by 0.6 mg one hour later, started within 24 hours",
      "C": "Intravenous antibiotics for presumed septic arthritis while awaiting culture results",
      "D": "Probenecid 500 mg twice daily to speed resolution of the acute attack"
    },
    "answer": "B",
    "explanation": "Low-dose colchicine started early, an NSAID, or a glucocorticoid are first-line choices for an acute flare. Starting allopurinol at a full dose in the middle of a flare can worsen it and is not the way to begin urate lowering. Crystals confirm gout, so antibiotics are not indicated unless infection is suspected. Probenecid lowers urate over time and does not treat an attack.",
    "id": 203
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 61-year-old man with chronic kidney disease stage 3 and three gout flares this year is starting urate-lowering therapy. Which regimen is correct?",
    "options": {
      "A": "Allopurinol 100 mg daily or lower, titrated every few weeks to a urate below 6 mg/dL, with prophylaxis",
      "B": "Febuxostat 120 mg daily first, because allopurinol is unsafe in kidney disease",
      "C": "Allopurinol 600 mg daily from day one, to reach the target as quickly as possible",
      "D": "Colchicine 0.6 mg daily alone as permanent therapy to lower serum urate"
    },
    "answer": "A",
    "explanation": "Allopurinol is first-line even in chronic kidney disease when started low and titrated to target, with anti-inflammatory prophylaxis for several months. Febuxostat carries a cardiovascular warning and is an alternative, not the preferred drug. A starting dose of 600 mg raises the risk of hypersensitivity reactions. Colchicine prevents flares but does not lower serum urate.",
    "id": 204
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 68-year-old woman has a DXA T-score of negative 2.9 at the femoral neck. Creatinine clearance is 75 mL/min and vitamin D is replete. Which therapy is most appropriate first?",
    "options": {
      "A": "Estrogen alone for ten years, since bone loss is related to menopause",
      "B": "Calcium supplements alone at 2,000 mg daily, with no additional medication",
      "C": "Oral alendronate 70 mg weekly, with calcium, vitamin D and fall prevention",
      "D": "Teriparatide as the initial agent for every woman with this T-score"
    },
    "answer": "C",
    "explanation": "An oral bisphosphonate with calcium, vitamin D and fall prevention is first-line for osteoporosis in a patient with normal kidney function. Estrogen is not first-line for osteoporosis alone because of cardiovascular and cancer risks. Calcium by itself does not treat osteoporosis and excess increases stone risk. Teriparatide is reserved for very high fracture risk, not as the starting agent for everyone.",
    "id": 205
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 45-year-old woman has 3 months of swollen metacarpophalangeal joints, 90 minutes of morning stiffness and a positive anti-CCP. What is the best next step?",
    "options": {
      "A": "Prescribe naproxen alone and recheck in six months to see how she is doing",
      "B": "Start long-term prednisone 40 mg daily and refer only if she does not respond within three months",
      "C": "Reassure her that a negative rheumatoid factor excludes rheumatoid arthritis completely",
      "D": "Refer promptly to rheumatology, aiming for evaluation and DMARD therapy within about six weeks"
    },
    "answer": "D",
    "explanation": "Early referral and disease-modifying therapy within the window of opportunity limit joint damage. Naproxen alone with a six-month wait delays DMARDs. Long-term high-dose prednisone causes harm and does not alter the disease course. Her rheumatoid factor status is not given, and a negative result would not exclude disease anyway, since anti-CCP is positive.",
    "id": 206
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 72-year-old man on prednisone 10 mg daily for polymyalgia rheumatica for 6 months has a T-score of negative 1.8 and a prior vertebral fracture. What is the best action?",
    "options": {
      "A": "Reassure him, since his T-score is not in the osteoporotic range",
      "B": "Stop prednisone abruptly to avoid any further bone loss from the drug",
      "C": "Start bone-protective therapy, such as a bisphosphonate, because of the fragility fracture and steroid use",
      "D": "Add a loop diuretic to increase urinary calcium excretion and protect his bones"
    },
    "answer": "C",
    "explanation": "A vertebral fragility fracture plus ongoing glucocorticoids defines high risk, and treatment is indicated even with a T-score above negative 2.5. Reassurance based on the T-score ignores the fracture. Abrupt prednisone cessation risks adrenal insufficiency and relapse of the disease. Loop diuretics increase calcium loss and worsen bone density.",
    "id": 207
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 60-year-old woman takes methotrexate for rheumatoid arthritis. Which dosing instruction is correct?",
    "options": {
      "A": "Take 15 mg every day, with food, and skip a dose if she feels well",
      "B": "Take 15 mg once weekly with daily folic acid, and have regular blood count and liver monitoring",
      "C": "Take 15 mg once weekly, together with trimethoprim-sulfamethoxazole for infection prevention each winter",
      "D": "Take 5 mg daily and stop every third month to rest her bone marrow"
    },
    "answer": "B",
    "explanation": "Methotrexate is dosed once weekly with folic acid, and requires CBC, liver enzyme and creatinine monitoring. Daily dosing is a dangerous and sometimes fatal error. Trimethoprim-sulfamethoxazole increases marrow toxicity and should be avoided with methotrexate. Intermittent daily dosing with planned stops is not an accepted regimen.",
    "id": 208
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 55-year-old man who takes hydrochlorothiazide has serum urate of 9.2 mg/dL and recurrent flares. Besides starting urate-lowering therapy, which adjustment is most helpful?",
    "options": {
      "A": "Add a second thiazide diuretic to increase urinary uric acid excretion",
      "B": "Switch hydrochlorothiazide to losartan, which has a mild uricosuric effect",
      "C": "Start low-dose aspirin daily, which lowers serum urate levels and prevents further gout flares",
      "D": "Increase his intake of organ meats, since purine loading prevents flares"
    },
    "answer": "B",
    "explanation": "Thiazides raise urate, and losartan lowers it modestly while treating hypertension. A second thiazide would worsen hyperuricemia. Low-dose aspirin raises urate slightly rather than lowering it. Organ meats are purine rich and worsen gout, so increasing them is the opposite of the advice.",
    "id": 209
  },
  {
    "domain": "chronic_disease",
    "chapter": 23,
    "question": "A 52-year-old woman with a hot, swollen knee, fever of 38.6 C and a joint fluid white count of 75,000 per microliter is brought in. What is the best step?",
    "options": {
      "A": "Treat for gout with colchicine and send her home with a follow-up visit next week",
      "B": "Inject intra-articular corticosteroid immediately, since crystal arthritis is the most likely cause",
      "C": "Obtain a joint culture and Gram stain, and arrange urgent treatment for septic arthritis",
      "D": "Order a bone density scan and start a bisphosphonate before she leaves"
    },
    "answer": "C",
    "explanation": "Fever, a hot joint and a white count above 50,000 suggest septic arthritis, which needs culture, urgent antibiotics and drainage. Sending her home on colchicine could miss a joint-destroying infection. Injecting a steroid into a possibly infected joint is harmful. A bone density scan has no role in an acutely infected joint.",
    "id": 210
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 47-year-old woman has heartburn three times weekly for 4 months and no dysphagia, weight loss or bleeding. Her BMI is 31. What is the best initial management?",
    "options": {
      "A": "Lifestyle changes and an 8-week trial of once-daily PPI taken before breakfast",
      "B": "Immediate upper endoscopy with biopsy, before any acid suppression is attempted",
      "C": "A 24-hour pH study with manometry before a single dose of medication",
      "D": "Laparoscopic fundoplication, because medical therapy rarely controls symptoms in obese patients"
    },
    "answer": "A",
    "explanation": "Typical symptoms without alarm features justify empiric PPI therapy plus lifestyle measures and weight loss. Immediate endoscopy is reserved for alarm features or failure of therapy. A pH study and manometry come later, for refractory symptoms or before surgery. Fundoplication is not the first step and sleeve or antireflux surgery requires objective testing first.",
    "id": 211
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 33-year-old man has epigastric pain and early satiety for 6 weeks. He is not taking NSAIDs and has no alarm features. What is the recommended next step?",
    "options": {
      "A": "Upper endoscopy within the week, since all dyspepsia requires direct visualization",
      "B": "Stool antigen or urea breath test for H. pylori, treating if positive",
      "C": "Serum H. pylori antibody test, since serology is the most accurate option",
      "D": "Empiric colonoscopy to exclude a lower gastrointestinal cause of the symptoms"
    },
    "answer": "B",
    "explanation": "In patients under 60 without alarm features, a noninvasive test-and-treat approach for H. pylori is recommended using a breath or stool test. Endoscopy is not required for every dyspeptic patient. Serology cannot distinguish active infection from past exposure and is not preferred. Colonoscopy evaluates the lower tract and does not address epigastric symptoms.",
    "id": 212
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 41-year-old woman tests positive for H. pylori on a stool antigen test and is allergic to penicillin. Which first-line regimen is most appropriate?",
    "options": {
      "A": "Triple therapy with clarithromycin, amoxicillin and a PPI for seven days in all patients",
      "B": "Bismuth subsalicylate alone, taken four times daily for four weeks",
      "C": "Bismuth quadruple therapy with a PPI, tetracycline and metronidazole for 14 days",
      "D": "A single dose of metronidazole combined with a daily antacid"
    },
    "answer": "C",
    "explanation": "Bismuth quadruple therapy for 14 days is preferred and does not rely on penicillin. Clarithromycin triple therapy includes amoxicillin, which she cannot take, and clarithromycin resistance is common. Bismuth by itself does not reliably eradicate the organism. A single dose of metronidazole with an antacid is far too little to eradicate infection.",
    "id": 213
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 26-year-old woman has 8 months of cramping lower abdominal pain relieved by defecation, with alternating loose and hard stools. CBC, tissue transglutaminase IgA and fecal calprotectin are normal. What is the most appropriate management?",
    "options": {
      "A": "Immediate colonoscopy with random biopsies to rule out microscopic colitis and inflammatory bowel disease",
      "B": "Long-term daily opioids to control the pain and reduce stool frequency",
      "C": "Referral for surgical evaluation of the lower bowel and possible resection",
      "D": "Education, soluble fiber, a trial of low FODMAP diet, and a low-dose tricyclic if pain persists"
    },
    "answer": "D",
    "explanation": "She meets Rome IV criteria with normal screening tests and no alarm features, so a positive diagnosis and stepwise treatment are appropriate. Colonoscopy with random biopsies is not required in a young patient without alarm features. Opioids worsen bowel dysfunction and are not used in IBS. Surgery has no role in functional bowel disease.",
    "id": 214
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 35-year-old man with IBS-D has frequent urgency but little pain. Which medication most directly reduces stool frequency?",
    "options": {
      "A": "Loperamide 2 mg as needed, with the dose limited to avoid constipation",
      "B": "Linaclotide 290 micrograms daily before breakfast, to speed bowel motility",
      "C": "Polyethylene glycol 17 g twice daily, since it regulates stool consistency",
      "D": "Lubiprostone 8 micrograms twice daily, used to treat chronic constipation"
    },
    "answer": "A",
    "explanation": "Loperamide slows transit and reduces stool frequency in IBS-D, though it does not relieve pain. Linaclotide, polyethylene glycol and lubiprostone all increase stool water or motility and are used for constipation-predominant disease, so they would worsen his diarrhea.",
    "id": 215
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 22-year-old woman has 6 weeks of bloody diarrhea, nocturnal stools and a fecal calprotectin of 850 micrograms per gram. Stool cultures and C. difficile testing are negative. What is the best next step?",
    "options": {
      "A": "Reassure her that this is irritable bowel syndrome and recommend a high fiber diet",
      "B": "Start loperamide and ibuprofen for symptom control, with review in three months at the clinic",
      "C": "Begin long-term oral prednisone and arrange an elective review the following year",
      "D": "Refer urgently to gastroenterology for colonoscopy with biopsies, after excluding infection"
    },
    "answer": "D",
    "explanation": "Bloody diarrhea, nocturnal symptoms and a very high calprotectin suggest inflammatory bowel disease, which needs colonoscopy and specialist care. IBS does not cause bleeding or high calprotectin. Loperamide and NSAIDs can precipitate toxic megacolon or flares. Prolonged prednisone without a diagnosis is unsafe and delays definitive treatment.",
    "id": 216
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 56-year-old man with type 2 diabetes and obesity has mildly elevated ALT and hepatic steatosis on ultrasound. His FIB-4 is 1.9. What should be done next?",
    "options": {
      "A": "Reassure him that fatty liver is benign and recheck only if he becomes jaundiced",
      "B": "Order a liver biopsy immediately, since an indeterminate score is an indication",
      "C": "Perform vibration-controlled transient elastography, and manage lifestyle and cardiometabolic risk factors",
      "D": "Start vitamin E 800 IU and pioglitazone together, with no additional risk assessment"
    },
    "answer": "C",
    "explanation": "A FIB-4 between 1.3 and 2.67 is indeterminate, so a second noninvasive test such as elastography is the next step along with lifestyle and risk factor control. Reassurance ignores the risk of fibrosis in a diabetic patient. Biopsy is not the next step before noninvasive testing. Starting two drugs without staging the fibrosis is premature.",
    "id": 217
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 61-year-old woman has taken omeprazole 20 mg daily for 9 years after a single episode of dyspepsia. EGD at the time showed no esophagitis, ulcer or Barrett esophagus. What is the best approach?",
    "options": {
      "A": "Increase the dose to twice daily, since long-term use requires stronger suppression of acid secretion",
      "B": "Continue indefinitely, since stopping a PPI is never advisable after nine years",
      "C": "Add a prokinetic and an H2 blocker at the same time, to prevent rebound",
      "D": "Attempt to reduce or stop the PPI by tapering, since there is no clear ongoing indication"
    },
    "answer": "D",
    "explanation": "Without an indication such as erosive esophagitis, Barrett esophagus or ulcer risk, deprescribing by tapering is appropriate, with counseling about transient rebound. Doubling the dose adds exposure without benefit. Stating that stopping is never advisable ignores the absence of an indication. Adding more drugs to prevent rebound is unnecessary.",
    "id": 218
  },
  {
    "domain": "chronic_disease",
    "chapter": 24,
    "question": "A 52-year-old white man with 12 years of weekly heartburn, central obesity and a 20 pack-year smoking history asks about cancer risk. What is the most appropriate recommendation?",
    "options": {
      "A": "No testing is needed, because chronic reflux symptoms never lead to esophageal cancer or any precancerous change",
      "B": "A barium swallow every year, since it detects early adenocarcinoma reliably",
      "C": "Screening upper endoscopy for Barrett esophagus, given chronic reflux and multiple risk factors",
      "D": "A fecal immunochemical test each year, since it detects esophageal cancer"
    },
    "answer": "C",
    "explanation": "Male sex, chronic reflux, white race, central obesity and smoking support one-time screening endoscopy for Barrett esophagus. Claiming reflux never leads to cancer ignores the metaplasia to adenocarcinoma sequence. Barium swallows lack sensitivity for early mucosal change. Fecal immunochemical tests screen for colorectal neoplasia and do not detect esophageal cancer.",
    "id": 219
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "A 76-year-old man's wife reports a 2-year decline in memory and difficulty managing bills. His MoCA is 20 out of 30. Which set of initial tests is most appropriate?",
    "options": {
      "A": "Lumbar puncture and amyloid PET scan, ordered in the primary care office",
      "B": "CBC, metabolic panel, TSH, vitamin B12, depression screening and brain imaging",
      "C": "Genetic testing for APOE, with no other laboratory tests at this stage",
      "D": "Electroencephalography and carotid ultrasound as the first and only evaluation"
    },
    "answer": "B",
    "explanation": "The standard first evaluation seeks reversible contributors with basic labs, B12, TSH and depression screening, and includes structural neuroimaging. Lumbar puncture and amyloid PET are specialist tests for atypical or uncertain cases. APOE genotyping is not recommended for routine diagnosis. An EEG and carotid ultrasound do not address the common reversible causes.",
    "id": 220
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "A 72-year-old man has fluctuating alertness, well-formed visual hallucinations of children, and a mild resting tremor. He is agitated at night. Which medication should be avoided?",
    "options": {
      "A": "Rivastigmine, because it worsens the hallucinations in this type of dementia",
      "B": "Melatonin at bedtime, because it can cause severe motor symptoms",
      "C": "Haloperidol, because of severe neuroleptic sensitivity in Lewy body dementia",
      "D": "Exercise therapy, because it can aggravate the fluctuations in alertness"
    },
    "answer": "C",
    "explanation": "Patients with Lewy body dementia can develop severe, sometimes fatal reactions to typical antipsychotics such as haloperidol. Rivastigmine often improves hallucinations and cognition in this condition. Melatonin is a reasonable option for sleep disturbance. Exercise is encouraged and does not worsen fluctuation.",
    "id": 221
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "A 79-year-old woman with Alzheimer disease starts donepezil 5 mg daily. After 6 weeks she tolerates it well, with a resting heart rate of 62. What is the next step?",
    "options": {
      "A": "Increase the dose to 10 mg daily and monitor heart rate and weight",
      "B": "Stop the drug, since there has been no obvious improvement in memory",
      "C": "Add haloperidol to prevent expected side effects of the cholinesterase inhibitor",
      "D": "Switch immediately to memantine alone, since donepezil works only in severe disease"
    },
    "answer": "A",
    "explanation": "Donepezil is increased to 10 mg after 4 to 6 weeks if tolerated, with attention to bradycardia, syncope and weight loss. Stabilization rather than visible improvement is the expected benefit, so stopping at six weeks is premature. Haloperidol does not prevent side effects and carries risks in dementia. Donepezil is effective in mild to moderate disease, and memantine is reserved for moderate to severe disease.",
    "id": 222
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "A 74-year-old man with moderate dementia has been pacing and shouting at night for a week. He has not had a bowel movement in 5 days. What is the best first step?",
    "options": {
      "A": "Start risperidone 1 mg nightly, to be continued indefinitely if effective",
      "B": "Prescribe lorazepam 1 mg at bedtime, with an additional dose as needed",
      "C": "Give diphenhydramine 50 mg at night, since it helps with both sleep and agitation in older patients",
      "D": "Evaluate for treatable triggers such as constipation, pain, retention or infection"
    },
    "answer": "D",
    "explanation": "Behavioral symptoms often have a physical trigger, and constipation is a classic one, so look for and treat triggers before any drug. Risperidone carries a mortality warning and should be a last resort at the lowest dose for the shortest time. Lorazepam and diphenhydramine worsen confusion and increase falls in older adults.",
    "id": 223
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "A 70-year-old woman takes oxybutynin for urgency. After starting donepezil for dementia, her incontinence worsened. Which description fits this situation?",
    "options": {
      "A": "A prescribing cascade, since the cholinesterase inhibitor may have caused the urinary symptoms",
      "B": "A drug allergy, since incontinence always indicates an immune reaction",
      "C": "A normal consequence of dementia that should be treated with more anticholinergics",
      "D": "Expected improvement, because cholinesterase inhibitors strengthen the bladder wall and reduce urinary frequency"
    },
    "answer": "A",
    "explanation": "Cholinesterase inhibitors can cause or worsen urinary urgency and incontinence, and adding an anticholinergic opposes the dementia drug while worsening cognition, which is a prescribing cascade. Incontinence is not an allergy. Adding more anticholinergics compounds the problem. The drug does not strengthen the bladder wall.",
    "id": 224
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "Which medication in a 78-year-old woman with a history of falls is the strongest candidate for tapering and stopping?",
    "options": {
      "A": "Lisinopril 10 mg daily, with a blood pressure of 148/86 mm Hg",
      "B": "Alprazolam 0.5 mg nightly, taken for six years for sleep",
      "C": "Atorvastatin 40 mg daily, used after her coronary stent placement",
      "D": "Levothyroxine 75 micrograms daily, with a normal TSH level"
    },
    "answer": "B",
    "explanation": "Benzodiazepines in older adults increase falls, fractures and cognitive impairment, are on the Beers list, and should be tapered gradually with CBT for insomnia. Lisinopril with an elevated blood pressure is appropriate treatment. A statin after coronary stenting is secondary prevention and should continue. Levothyroxine with a normal TSH is correctly dosed.",
    "id": 225
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "A 77-year-old man with type 2 diabetes, advanced heart failure and moderate dementia has recurrent hypoglycemia on glipizide, with an A1c of 6.1 percent. What is the best adjustment?",
    "options": {
      "A": "Increase glipizide to improve control, since a lower A1c always protects the patient",
      "B": "Add insulin to stabilize glucose, with a goal A1c below 6.0 percent",
      "C": "Reduce or stop the sulfonylurea, and relax the A1c goal to avoid hypoglycemia",
      "D": "Stop all glucose monitoring and all diabetes medications at the next visit"
    },
    "answer": "C",
    "explanation": "In patients with complex health and hypoglycemia, treatment is de-intensified and the A1c goal is relaxed, usually below 8.0 percent or symptom-based, and sulfonylureas are Beers-listed. Increasing the drug or adding insulin raises the risk of dangerous lows. Stopping all monitoring and therapy without considering glucose symptoms is also inappropriate.",
    "id": 226
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "An 82-year-old man takes 11 medications, including daily aspirin 81 mg for primary prevention, omeprazole for 8 years without esophagitis, and diphenhydramine at night. What is the most appropriate approach?",
    "options": {
      "A": "Add a new medication to treat the side effects of each existing one",
      "B": "Perform a structured review, then deprescribe one drug at a time, starting with high-risk agents",
      "C": "Stop all 11 medications simultaneously to reset his physiology",
      "D": "Leave the list unchanged, since changing medications is riskier than continuing them"
    },
    "answer": "B",
    "explanation": "A structured review followed by stepwise deprescribing, beginning with Beers-listed high-risk drugs such as diphenhydramine, is the recommended approach. Adding drugs for side effects creates cascades. Stopping everything at once makes it impossible to identify problems and can be dangerous. Doing nothing leaves ongoing harm from a list with several inappropriate drugs.",
    "id": 227
  },
  {
    "domain": "chronic_disease",
    "chapter": 25,
    "question": "A 75-year-old woman with mild Alzheimer disease and a good performance status asks about driving. She has had one near miss. What is the best advice?",
    "options": {
      "A": "She must stop driving today, since any diagnosis of dementia is a legal ban",
      "B": "She can drive freely, since mild disease never affects driving ability",
      "C": "Use informant reports and an occupational therapy on-road evaluation, and recheck at intervals",
      "D": "Her family should take the car keys without discussing it with her or involving her primary physician"
    },
    "answer": "C",
    "explanation": "Driving decisions in mild dementia are individualized, using informant history, a formal on-road assessment and periodic reassessment. A diagnosis alone is not an automatic ban. Claiming mild disease never affects driving ignores the near miss and the risk that rises with progression. Removing the keys without discussion damages trust and independence and is not recommended as a first step.",
    "id": 228
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 57-year-old man with hypertension calls the office reporting 30 minutes of crushing substernal chest pressure with sweating that began at rest. He has no known allergies and last took no new medications. What is the best immediate instruction?",
    "options": {
      "A": "Come to the office within the hour so an electrocardiogram can be obtained and read",
      "B": "Take a proton pump inhibitor and an antacid, then schedule a visit tomorrow morning",
      "C": "Drive himself to the nearest emergency department and bring a list of his medications",
      "D": "Call emergency services, chew aspirin 162 to 325 mg, and wait for the ambulance"
    },
    "answer": "D",
    "explanation": "Calling emergency services and chewing aspirin is correct because rest pain lasting over 20 minutes with diaphoresis is an acute coronary syndrome until proven otherwise and requires immediate transport with defibrillation capability. Coming to the office wastes time that matters when the electrocardiogram can be done by paramedics. Antacids and a next-day visit treat reflux and ignore a possible infarction. Driving himself risks arrest at the wheel without defibrillation support and delays treatment.",
    "id": 229
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 29-year-old woman who takes a combined oral contraceptive reports two days of pleuritic chest pain after a long flight. Heart rate is 88, oxygen saturation 98 percent, and no leg swelling. Gestalt probability of pulmonary embolism is low. What is the next step?",
    "options": {
      "A": "Order a D-dimer, because estrogen use means she fails the pulmonary embolism rule-out criteria",
      "B": "Order CT pulmonary angiography immediately without any prior testing, because estrogen use makes embolism highly likely",
      "C": "Reassure her and discharge, because her vital signs and oxygen saturation are normal",
      "D": "Start therapeutic anticoagulation empirically and arrange outpatient ultrasound of both legs within the week"
    },
    "answer": "A",
    "explanation": "Estrogen use is one of the eight rule-out criteria, so she cannot be cleared by those criteria alone and the Wells score and D-dimer pathway follows, with a negative result ending the workup. Immediate CT angiography exposes a low-probability patient to radiation and contrast without need. Discharge on normal vital signs alone ignores that normal vital signs do not exclude embolism. Empiric anticoagulation carries bleeding risk and is reserved for high pretest probability while imaging is delayed.",
    "id": 230
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 62-year-old man with an intermediate pretest probability for obstructive coronary disease has stable exertional angina and a normal resting electrocardiogram. Which initial test is most appropriate according to the 2021 chest pain guideline?",
    "options": {
      "A": "Coronary artery calcium scoring alone to decide whether any further testing is needed",
      "B": "Resting transthoracic echocardiography to measure ejection fraction and wall motion",
      "C": "Coronary CT angiography or stress imaging, with the choice guided by his ability to exercise",
      "D": "Immediate invasive coronary angiography because the symptoms are typical for angina pectoris"
    },
    "answer": "C",
    "explanation": "Coronary CT angiography or stress imaging is correct for stable intermediate to high risk patients without known disease. Calcium scoring alone can miss noncalcified plaque in symptomatic patients, so a zero score does not close the case. Resting echocardiography assesses function but does not diagnose obstructive stenosis. Invasive angiography as a first test exposes patients to procedural risk and is reserved for high-risk findings or refractory symptoms.",
    "id": 231
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 74-year-old woman with a body mass index of 38 has three months of exertional breathlessness and ankle edema. Her B-type natriuretic peptide is 95 pg/mL. What is the best interpretation of this result?",
    "options": {
      "A": "Heart failure is excluded because the value is below the standard threshold",
      "B": "The value is likely falsely low because obesity lowers natriuretic peptide levels",
      "C": "The value confirms heart failure with preserved ejection fraction in a woman her age",
      "D": "The value is invalid because sacubitril-valsartan has been taken for several months"
    },
    "answer": "B",
    "explanation": "Obesity lowers circulating natriuretic peptides, so a value near the threshold in a patient with a body mass index above 35 is less reassuring and echocardiography should still be considered. Calling heart failure excluded ignores this effect. Saying it confirms preserved ejection fraction misreads a low value as a positive one. Sacubitril-valsartan raises B-type values, not lowers them, and the patient has not been described as taking it.",
    "id": 232
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 44-year-old man has brief episodes of rapid regular palpitations ending abruptly. His electrocardiogram in the office shows a short PR interval with a delta wave. Which statement is correct?",
    "options": {
      "A": "Preexcitation is present, so atrioventricular nodal blockers should be avoided if atrial fibrillation develops",
      "B": "Reassurance is sufficient because the tracing shows an expected variant of normal conduction in healthy young adults",
      "C": "Treat with a calcium channel blocker daily to prevent the delta wave from appearing",
      "D": "Obtain a thyroid panel because delta waves are caused by hyperthyroidism in young men presenting with palpitations"
    },
    "answer": "A",
    "explanation": "A short PR with a delta wave is Wolff-Parkinson-White preexcitation, and in atrial fibrillation, blocking the atrioventricular node can drive conduction down the accessory pathway and cause ventricular fibrillation, so he needs electrophysiology referral. Calling it a normal variant misses a dangerous pathway. Calcium channel blockers do not remove the pathway and are unsafe here. Thyroid disease causes tachycardia but does not produce a delta wave.",
    "id": 233
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 19-year-old college student faints after standing for an hour in a hot, crowded room, with preceding nausea and tunnel vision. Examination and electrocardiogram are normal. What is the best management?",
    "options": {
      "A": "Order a tilt table test and echocardiography before allowing him to return to school classes or team sports",
      "B": "Start a beta blocker to blunt the sympathetic surge that triggers vasovagal episodes during upright posture and exertion",
      "C": "Obtain a head CT and electroencephalogram to exclude a seizure disorder",
      "D": "Reassure, teach recognition of the prodrome, and advise fluids, salt and counterpressure maneuvers"
    },
    "answer": "D",
    "explanation": "Education, hydration, added salt and counterpressure maneuvers are the standard approach for classic low-risk vasovagal syncope. Tilt testing and echocardiography are unnecessary when the history is classic and the examination normal. Beta blockers have not shown benefit for preventing vasovagal syncope and are not recommended. Head CT and electroencephalography have very low yield without focal findings or a seizure-like history.",
    "id": 234
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 68-year-old man has a syncope with no prodrome while carrying groceries. He has a prior myocardial infarction and an ejection fraction of 30 percent on a previous echocardiogram. What is the best disposition?",
    "options": {
      "A": "Hospital admission with telemetry and electrophysiology evaluation for ventricular arrhythmia",
      "B": "Outpatient two-week ambulatory patch monitor and routine cardiology follow-up in the clinic after discharge",
      "C": "Discharge with instructions to increase fluids and review his antihypertensive medications at home",
      "D": "Tilt table testing to determine whether the event was neurally mediated"
    },
    "answer": "A",
    "explanation": "Syncope without prodrome in a patient with ischemic cardiomyopathy and a low ejection fraction suggests ventricular tachycardia, so inpatient monitoring and electrophysiology assessment for a defibrillator are needed. A routine outpatient patch monitor delays protection from sudden death. Fluids and medication review address orthostatic causes and miss the more dangerous one. Tilt testing evaluates reflex syncope, which is not the leading concern.",
    "id": 235
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 77-year-old woman with Parkinson disease has dizziness on standing. Blood pressure falls from 138/80 lying down to 108/66 after two minutes standing. She is on tamsulosin and a diuretic. What is the best first step?",
    "options": {
      "A": "Start midodrine at bedtime so that its effect is greatest overnight",
      "B": "Review and reduce contributing drugs such as the alpha blocker and diuretic, and add nonpharmacologic measures",
      "C": "Begin fludrocortisone 0.2 mg twice daily without any change in current medications or fluid and salt intake advice",
      "D": "Order a tilt table test to confirm neurogenic orthostatic hypotension before starting any treatment or adjusting medications"
    },
    "answer": "B",
    "explanation": "Deprescribing contributing medicines and using slow positional changes, fluids and compression is the first step in orthostatic hypotension. Midodrine at bedtime would worsen supine hypertension and the last dose should be at least four hours before lying down. Starting fludrocortisone at a high dose without addressing drugs risks hypokalemia and edema. A tilt table test is unnecessary because orthostatic vital signs already confirm the diagnosis.",
    "id": 236
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 26,
    "question": "A 52-year-old man has weekly episodes of palpitations lasting about 20 minutes. A resting electrocardiogram and echocardiogram are normal. Which monitoring strategy is best suited to capture the rhythm?",
    "options": {
      "A": "A 24-hour Holter monitor, because it records every heartbeat continuously and cheaply",
      "B": "An implantable loop recorder, because symptoms occur too rarely for any external device",
      "C": "A treadmill exercise stress test, because palpitations always signal exertional arrhythmias",
      "D": "A patch or event monitor worn for one to four weeks until symptoms occur"
    },
    "answer": "D",
    "explanation": "Weekly symptoms are best captured by a patch monitor or event recorder worn for up to a month. A 24-hour Holter is designed for daily symptoms and will probably miss a weekly event. A loop recorder is reserved for infrequent events less than monthly or very serious ones. Treadmill testing helps only when palpitations are exertional, which is not described here.",
    "id": 237
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 36-year-old man has three months of epigastric burning with no weight loss, vomiting, bleeding or family history of gastric cancer. He takes no medications. What is the best next step?",
    "options": {
      "A": "Upper endoscopy with biopsies because epigastric burning always requires direct visualization of the mucosa",
      "B": "Test for Helicobacter pylori with stool antigen or breath testing and treat if positive",
      "C": "Begin a four-month course of proton pump inhibitor therapy without any further testing",
      "D": "Order abdominal computed tomography to look for pancreatic and biliary disease"
    },
    "answer": "B",
    "explanation": "In a patient younger than 60 without alarm features, test-and-treat for H. pylori is the guideline-supported first step. Immediate endoscopy is reserved for older patients or those with alarm features and exposes a low-risk patient to unneeded cost. Open-ended acid suppression without testing misses a curable infection and may mask warning signs. Computed tomography has low yield for isolated dyspepsia without pain pattern or lipase abnormality.",
    "id": 238
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 55-year-old woman needs a breath test to confirm H. pylori eradication. She finished bismuth quadruple therapy three weeks ago and takes omeprazole daily. What should be done before testing?",
    "options": {
      "A": "Perform the test now because the result will be accurate once treatment is complete and symptoms resolve",
      "B": "Switch from omeprazole to a histamine blocker for one week before testing, then proceed with the breath test",
      "C": "Order serology instead because antibody levels fall quickly after successful treatment",
      "D": "Wait at least four weeks after antibiotics and hold the proton pump inhibitor two weeks"
    },
    "answer": "D",
    "explanation": "Testing requires at least four weeks since antibiotics and bismuth and two weeks off the proton pump inhibitor, because both can suppress bacterial load and cause a false-negative result. Testing now fails both conditions. A one-week switch to a histamine blocker is too short a washout. Serology stays positive for months to years after eradication and cannot confirm cure.",
    "id": 239
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 68-year-old man has progressive difficulty swallowing solid foods over two months and has lost 7 kilograms. What is the best initial test?",
    "options": {
      "A": "Upper endoscopy with biopsies to exclude esophageal malignancy and obtain tissue",
      "B": "Trial of a proton pump inhibitor for eight weeks and review if symptoms persist",
      "C": "High-resolution esophageal manometry to evaluate for a primary motility disorder",
      "D": "Modified barium swallow with a speech-language pathologist to evaluate aspiration risk"
    },
    "answer": "A",
    "explanation": "Progressive solid-food dysphagia with weight loss in an older patient is cancer until proven otherwise, and endoscopy allows both visualization and biopsy. A trial of acid suppression delays diagnosis. Manometry is for suspected motility disorders after endoscopy is unrevealing. A modified barium swallow evaluates oropharyngeal dysfunction, which presents with coughing and choking at the start of the swallow.",
    "id": 240
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 24-year-old man with asthma and eczema has repeated episodes of food sticking in the chest, with one impaction. Endoscopy shows rings and furrows. What finding on biopsy confirms the likely diagnosis?",
    "options": {
      "A": "Intestinal metaplasia with goblet cells above the gastroesophageal junction",
      "B": "Fifteen or more eosinophils per high-power field in esophageal mucosa",
      "C": "Fewer than five eosinophils per high-power field with basal cell hyperplasia",
      "D": "Multinucleated giant cells with intranuclear inclusions along the squamous epithelium"
    },
    "answer": "B",
    "explanation": "Eosinophilic esophagitis is diagnosed by 15 or more eosinophils per high-power field in symptomatic patients. Intestinal metaplasia describes Barrett esophagus, which is related to chronic reflux and not the atopic pattern here. Basal cell hyperplasia with few eosinophils is a nonspecific reflux change. Giant cells with inclusions describe herpetic esophagitis, which occurs in immunocompromised patients and causes odynophagia.",
    "id": 241
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 71-year-old man on apixaban for atrial fibrillation reports maroon stools and lightheadedness. Pulse is 112 and blood pressure 94/60. What is the best next step?",
    "options": {
      "A": "Stop apixaban and schedule outpatient colonoscopy within the week, with iron studies sent beforehand",
      "B": "Prescribe an oral iron supplement with food and recheck the hemoglobin level in two weeks",
      "C": "Send for fecal immunochemical testing to define the source of bleeding",
      "D": "Arrange emergency transfer for resuscitation, hemoglobin measurement and endoscopic evaluation"
    },
    "answer": "D",
    "explanation": "Tachycardia and hypotension with maroon stool on an anticoagulant indicate significant bleeding with hemodynamic compromise and require emergency transfer. Outpatient colonoscopy is too slow for an unstable patient. Oral iron treats chronic deficiency and does not address an acute bleed. Fecal immunochemical testing is a screening test for occult blood in colorectal cancer and has no role in overt bleeding.",
    "id": 242
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 63-year-old man with no symptoms has a hemoglobin of 10.8 g/dL, mean corpuscular volume of 72 fL, and ferritin of 9 ng/mL. What is the best next step?",
    "options": {
      "A": "Prescribe oral iron for six months and recheck the blood count",
      "B": "Order hemoglobin electrophoresis because microcytosis suggests thalassemia trait",
      "C": "Refer for upper and lower endoscopy to search for a source of blood loss",
      "D": "Begin intramuscular vitamin B12 injections and check folate levels in a month"
    },
    "answer": "C",
    "explanation": "Iron deficiency anemia in an older man indicates gastrointestinal blood loss until proven otherwise, so bidirectional endoscopy is recommended. Treating with iron alone, without a source evaluation, risks missing colorectal or gastric cancer. Electrophoresis would show normal ferritin in thalassemia, which is not the case with a ferritin of 9. Vitamin B12 therapy applies to macrocytic anemia, not microcytic.",
    "id": 243
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 59-year-old woman with fatigue and tingling in the feet has a hemoglobin of 10.1 g/dL, mean corpuscular volume of 112 fL and vitamin B12 of 140 pg/mL. What is the best treatment?",
    "options": {
      "A": "Folic acid 5 mg daily until the blood count returns to normal, then stop treatment entirely",
      "B": "Oral ferrous sulfate daily with vitamin C to improve absorption of iron and correct the anemia",
      "C": "Vitamin B12 replacement, by injection initially because neurologic symptoms are present",
      "D": "Observation with repeat laboratory tests in three months to see whether values change on their own"
    },
    "answer": "C",
    "explanation": "Vitamin B12 deficiency with neurologic symptoms needs prompt replacement, typically intramuscular at first. Folic acid alone can correct the anemia while allowing irreversible neurologic damage to progress. Iron addresses microcytic anemia and would not help a macrocytic picture. Waiting three months delays treatment while neuropathy can worsen.",
    "id": 244
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 70-year-old woman had a first episode of uncomplicated diverticulitis treated two weeks ago, and her last colonoscopy was eight years ago. What should be recommended?",
    "options": {
      "A": "Colonoscopy in six to eight weeks to exclude colorectal cancer",
      "B": "Elective sigmoid colectomy because recurrence is expected after a first episode",
      "C": "Avoidance of all nuts, seeds and popcorn for the rest of her life",
      "D": "A repeat computed tomography every year to monitor for new diverticula"
    },
    "answer": "A",
    "explanation": "Colonoscopy six to eight weeks after the episode is advised when no recent high-quality study exists, since cancer can mimic diverticulitis. Elective colectomy after one uncomplicated episode is not recommended, and decisions are individualized. Nuts and seeds have not been shown to cause diverticulitis. Annual computed tomography exposes the patient to radiation and does not change management.",
    "id": 245
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 27,
    "question": "A 45-year-old woman with ferritin of 18 ng/mL and heavy menses starts oral iron. Which regimen best balances absorption and tolerability?",
    "options": {
      "A": "Ferrous sulfate 325 mg three times daily taken with coffee or tea",
      "B": "Ferrous sulfate 325 mg once daily or on alternate days",
      "C": "Ferrous sulfate 650 mg twice daily taken with calcium supplements",
      "D": "Intravenous iron sucrose as first-line treatment for all women with deficiency"
    },
    "answer": "B",
    "explanation": "One tablet daily or alternate-day dosing improves fractional absorption by limiting the rise in hepcidin, and it reduces gastrointestinal side effects. Three-times-daily dosing increases adverse effects with little added absorption, and coffee, tea and calcium all impair iron absorption. Intravenous iron is reserved for intolerance, malabsorption, ongoing losses or comorbidities such as advanced kidney disease.",
    "id": 246
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 29-year-old woman has throbbing unilateral headaches with nausea and light sensitivity lasting a day, twice monthly, with a normal examination. Which approach is most appropriate?",
    "options": {
      "A": "Magnetic resonance imaging of the brain to exclude a structural lesion before starting any treatment",
      "B": "Daily topiramate to prevent attacks because every patient with migraine requires lifelong preventive therapy",
      "C": "Diagnose migraine, treat attacks early with a nonsteroidal drug, and add a triptan if needed",
      "D": "Order an erythrocyte sedimentation rate and C-reactive protein to look for arteritis"
    },
    "answer": "C",
    "explanation": "The history meets criteria for migraine without aura, so early nonsteroidal therapy with a triptan for severe attacks is correct. Imaging is not recommended in typical migraine with a normal examination. Prevention is considered at four or more headache days monthly or with disability, which is not present. Inflammatory markers address giant cell arteritis, a condition of older adults with temporal symptoms.",
    "id": 247
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 74-year-old woman reports a new right temporal headache, jaw pain while chewing and scalp tenderness for two weeks. Erythrocyte sedimentation rate is 85 mm per hour. What is the best next step?",
    "options": {
      "A": "Start prednisone 40 to 60 mg daily now and arrange temporal artery biopsy",
      "B": "Wait for the results of a temporal artery biopsy before beginning treatment",
      "C": "Prescribe sumatriptan and recheck the erythrocyte sedimentation rate in two weeks",
      "D": "Order magnetic resonance imaging of the brain and defer treatment until it is read"
    },
    "answer": "A",
    "explanation": "Giant cell arteritis threatens vision, so high-dose prednisone is started immediately and biopsy follows within about two weeks. Delaying steroids until biopsy risks permanent blindness. A triptan is not appropriate for secondary headache from arteritis and may cause vasoconstriction. Brain imaging does not evaluate the temporal arteries and delays treatment.",
    "id": 248
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 45-year-old man has sudden severe headache described as the worst of his life, reaching peak intensity within one minute, with onset three hours ago. What is the best next step?",
    "options": {
      "A": "Prescribe a triptan and arrange outpatient magnetic resonance imaging in a week",
      "B": "Reassure him that this is a tension-type headache and recommend acetaminophen",
      "C": "Begin oxygen at 12 liters per minute for fifteen minutes as for cluster headache",
      "D": "Send to the emergency department for a noncontrast head computed tomography scan"
    },
    "answer": "D",
    "explanation": "Thunderclap headache is subarachnoid hemorrhage until proven otherwise, and computed tomography performed within six hours is highly sensitive. A triptan could worsen vasospasm and delays diagnosis. Calling it tension-type misses the dangerous diagnosis. Oxygen therapy is for cluster headache, which has recurring orbital pain with autonomic features, not a single sudden peak.",
    "id": 249
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 36-year-old man has three weeks of nightly severe right retro-orbital pain with tearing and nasal congestion lasting an hour, and he paces during attacks. Which preventive drug is first choice?",
    "options": {
      "A": "Propranolol 80 mg daily, because beta blockers prevent cluster headache attacks reliably",
      "B": "Verapamil 240 mg daily, with an electrocardiogram before starting and with each increase",
      "C": "Amitriptyline 25 mg at night, which is first-line prevention for cluster headache",
      "D": "Daily sumatriptan 100 mg orally, taken throughout the entire cluster period"
    },
    "answer": "B",
    "explanation": "Verapamil is first-line prevention for cluster headache, with an electrocardiogram because it can prolong the PR interval. Propranolol is a migraine preventive without strong evidence in cluster headache. Amitriptyline is used for tension-type and migraine prevention. Daily oral triptans are not used preventively, and oral triptans act too slowly for acute attacks.",
    "id": 250
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 55-year-old woman has brief spinning sensations lasting 30 seconds when rolling over in bed. The Dix-Hallpike maneuver produces torsional upbeating nystagmus. What is the best treatment?",
    "options": {
      "A": "Meclizine 25 mg three times daily for four weeks until symptoms resolve",
      "B": "Diazepam 5 mg twice daily to suppress the vestibular response over time",
      "C": "Magnetic resonance imaging of the brain followed by referral to neurosurgery",
      "D": "The Epley canalith repositioning maneuver performed in the office"
    },
    "answer": "D",
    "explanation": "The findings confirm posterior canal benign paroxysmal positional vertigo, and canalith repositioning cures most patients in one or two sessions. Meclizine and benzodiazepines suppress the vestibular system, delay compensation and cause sedation in older adults. Magnetic resonance imaging is not needed for typical findings. Neurosurgical referral has no role here.",
    "id": 251
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 66-year-old man with diabetes and hypertension has had six hours of continuous vertigo, vomiting and inability to walk unaided. The head impulse test is normal. What does this finding suggest?",
    "options": {
      "A": "Posterior circulation stroke, requiring emergency imaging and stroke evaluation",
      "B": "Vestibular neuritis, which can be managed at home with brief vestibular suppressants",
      "C": "Benign paroxysmal positional vertigo, which can be treated with a canalith maneuver",
      "D": "Meniere disease, which should be treated with sodium restriction and a diuretic"
    },
    "answer": "A",
    "explanation": "A normal head impulse test in a patient with acute continuous vertigo and nystagmus suggests a central cause, and inability to walk plus vascular risk factors increase the concern for stroke. Vestibular neuritis produces an abnormal head impulse test with a catch-up saccade. Positional vertigo is brief and triggered by head movement, not continuous. Meniere disease causes episodic vertigo with hearing loss and tinnitus.",
    "id": 252
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 48-year-old woman has had mild low back pain for ten days after gardening, with a normal neurologic examination and no red flags. Which management is best?",
    "options": {
      "A": "Lumbar magnetic resonance imaging to identify the cause before starting any treatment",
      "B": "Advice to stay active, superficial heat and a short course of a nonsteroidal drug",
      "C": "Bed rest for one week followed by a short course of an oral opioid",
      "D": "Systemic prednisone for five days to reduce inflammation around the spinal nerve roots"
    },
    "answer": "B",
    "explanation": "Reassurance, activity, heat and a nonsteroidal drug fit current guidance for acute nonspecific low back pain. Imaging without red flags does not improve outcomes and leads to unnecessary procedures. Bed rest delays recovery and opioids add little benefit with real risks. Systemic corticosteroids have not shown benefit for nonradicular back pain.",
    "id": 253
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 41-year-old man with lumbar pain reports numbness around the buttocks and genitals and difficulty urinating since yesterday. What is the most appropriate next step?",
    "options": {
      "A": "Prescribe naproxen and physical therapy with a scheduled follow-up visit in two weeks in the clinic",
      "B": "Arrange an outpatient lumbar radiograph and a routine visit with an orthopedic surgeon next month",
      "C": "Emergency magnetic resonance imaging of the lumbar spine and surgical consultation",
      "D": "Perform epidural steroid injection at the next available clinic appointment for pain relief"
    },
    "answer": "C",
    "explanation": "Saddle anesthesia with urinary retention suggests cauda equina syndrome, a surgical emergency in which delay causes permanent deficits. Naproxen and routine follow-up would miss the window for decompression. A plain radiograph does not show neural compression, and nonurgent referral is too slow. Epidural injection does not relieve compression and delays surgery.",
    "id": 254
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 28,
    "question": "A 24-year-old man has insidious low back pain for six months with morning stiffness lasting an hour that improves with exercise and worsens with rest. Which is the best next step?",
    "options": {
      "A": "Prescribe tramadol and refer for lumbar spinal fusion evaluation",
      "B": "Reassure that this is mechanical strain and recommend bed rest during flares",
      "C": "Obtain a lumbar computed tomography scan to look for a herniated disc",
      "D": "Start a nonsteroidal drug and obtain sacroiliac imaging and HLA-B27 testing"
    },
    "answer": "D",
    "explanation": "Young age, insidious onset, morning stiffness over 30 minutes and improvement with exercise suggest axial spondyloarthritis, so nonsteroidal therapy and sacroiliac magnetic resonance imaging or radiographs with HLA-B27 are appropriate. Tramadol and fusion are not first-line treatments. Calling it mechanical strain and prescribing bed rest worsens inflammatory disease. A computed tomography scan for disc herniation does not fit the inflammatory pattern.",
    "id": 255
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 40-year-old woman has had three months of fatigue, poor sleep and low mood. Examination, complete blood count, thyroid-stimulating hormone and metabolic panel are normal. What is the best next step?",
    "options": {
      "A": "Screen for depression and sleep problems, then begin treatment for the diagnosis found",
      "B": "Order antinuclear antibody, Lyme serology, morning cortisol and a comprehensive vitamin panel at once",
      "C": "Refer for a bone marrow biopsy because the tests did not explain her persistent tiredness",
      "D": "Prescribe a stimulant and recheck laboratory values at the next visit in a year"
    },
    "answer": "A",
    "explanation": "Depression and sleep disorders are the most common causes of persistent fatigue, and a structured screen followed by treatment is the efficient next step. A broad panel of low-yield tests increases false positives without improving diagnosis. A bone marrow biopsy has no indication when the blood count is normal. Stimulants mask the symptom and do not treat the underlying cause.",
    "id": 256
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 33-year-old man has had profound fatigue for eight months after infectious mononucleosis, with worsening symptoms for two days after any exertion and unrefreshing sleep. Which management is most appropriate?",
    "options": {
      "A": "A progressive graded exercise program increasing duration each week regardless of post-exertional symptoms or crashes",
      "B": "Prolonged courses of valacyclovir to eradicate persistent Epstein-Barr virus infection",
      "C": "Activity pacing, treatment of sleep and orthostatic symptoms, and supportive cognitive therapy",
      "D": "High-dose oral prednisone for three weeks to suppress presumed underlying immune dysregulation and inflammation"
    },
    "answer": "C",
    "explanation": "Post-exertional malaise defines chronic fatigue syndrome, and pacing with symptom-directed care is the supported approach. Fixed graded exercise can worsen symptoms and is no longer recommended in current guidance. Extended antiviral therapy has no demonstrated benefit. Corticosteroids have not been shown to help and carry adverse effects.",
    "id": 257
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 29-year-old man returned from West Africa two weeks ago and has had daily fever, chills and headache for two days. A rapid malaria test is negative. What should be done?",
    "options": {
      "A": "Reassure him and treat the symptoms because the rapid test excludes malaria",
      "B": "Start empiric antibiotics for sinusitis and review him if symptoms persist",
      "C": "Obtain repeat thick and thin blood smears over 24 to 48 hours",
      "D": "Recommend an outpatient chest radiograph and recheck his symptoms in one week"
    },
    "answer": "C",
    "explanation": "A single negative test does not exclude malaria in a febrile traveler from an endemic area, and serial smears at 12 to 24 hour intervals are standard. Reassurance risks a missed falciparum infection that can be fatal. Antibiotics for sinusitis are not supported by the history. A chest radiograph and delayed review postpone a time-sensitive diagnosis.",
    "id": 258
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 68-year-old woman has had fever to 38.5 degrees Celsius most evenings for five weeks, an erythrocyte sedimentation rate of 92 mm per hour and a normal chest film. What is the best next step?",
    "options": {
      "A": "Begin empiric broad-spectrum antibiotics for presumed occult infection and reassess in a week",
      "B": "Start prednisone as a diagnostic therapeutic trial and follow the fever curve",
      "C": "Reassure her that the fever is likely viral and review the symptoms in a month",
      "D": "Repeat the history and examination, obtain blood cultures and proceed to computed tomography"
    },
    "answer": "D",
    "explanation": "Fever lasting more than three weeks with an unrevealing initial evaluation is a fever of unknown origin, which calls for repeated history and examination, cultures and imaging. Empiric antibiotics can mask endocarditis or tuberculosis. Prednisone given first can obscure lymphoma and delays the diagnosis. Calling it viral ignores the duration and elevated inflammatory marker.",
    "id": 259
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 71-year-old man has lost 7 percent of his body weight over five months. Initial laboratory tests, chest film, and PHQ-9 are normal, and his cancer screening is up to date. What is the next best step?",
    "options": {
      "A": "Start megestrol acetate to increase his appetite and body weight, even before reviewing diet or medications",
      "B": "Order whole-body PET/CT now to exclude a hidden cancer before any other basic assessment is considered",
      "C": "Reassure him that this is expected with age and recheck in a year",
      "D": "Review diet, dentition and medications, give nutritional support, and reassess in one to three months"
    },
    "answer": "D",
    "explanation": "After a normal first-line workup, nutritional support, correction of reversible contributors and close follow-up are appropriate, since a minority of cases remain unexplained. Megestrol raises thromboembolic risk and death in older adults. Whole-body imaging without localizing findings has low yield. Weight loss of this degree is not normal aging and should not wait a year.",
    "id": 260
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 52-year-old man who smokes has a 2.5 cm hard, nontender left supraclavicular node. What is the most appropriate plan?",
    "options": {
      "A": "Treat with amoxicillin-clavulanate for ten days and re-examine in two weeks",
      "B": "Prescribe prednisone for one week to see whether the node shrinks",
      "C": "Arrange imaging of the chest, abdomen and pelvis with urgent biopsy",
      "D": "Observe for four weeks because most nodes in adults are reactive"
    },
    "answer": "C",
    "explanation": "A hard supraclavicular node is highly suspicious for malignancy, so staging imaging and biopsy are prompt. Antibiotics and observation delay diagnosis when features are worrisome. Prednisone can partially treat lymphoma and obscure the pathology, so empiric steroids should not be used before diagnosis.",
    "id": 261
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 20-year-old college student has fever, exudative pharyngitis, posterior cervical nodes and splenomegaly. Which counseling point is most important?",
    "options": {
      "A": "Take amoxicillin for ten days to treat the associated streptococcal infection",
      "B": "Return to varsity football practice once the fever has resolved for two days",
      "C": "Expect that antibiotics will shorten the course of the viral illness",
      "D": "Avoid contact sports and heavy lifting for at least three to four weeks"
    },
    "answer": "D",
    "explanation": "Infectious mononucleosis can enlarge the spleen, and rupture is a risk with contact or strenuous activity, so a restriction for three to four weeks is advised. Amoxicillin causes a characteristic rash in mononucleosis and has no role without confirmed streptococcal infection. Returning to football after two days is unsafe. Antibiotics do not shorten viral illness.",
    "id": 262
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 45-year-old man has had a 3 cm cervical node for six weeks, night sweats and weight loss of 5 kilograms. What is the preferred diagnostic procedure?",
    "options": {
      "A": "Fine-needle aspiration alone, because it is the least invasive method available",
      "B": "Excisional biopsy of the most abnormal node to preserve architecture",
      "C": "Repeat ultrasound every month until the node enlarges further",
      "D": "A trial of oral corticosteroids to determine whether the node responds"
    },
    "answer": "B",
    "explanation": "B symptoms with a persistent enlarging node suggest lymphoma, and excisional biopsy preserves the architecture needed for classification. Fine-needle aspiration alone often fails to classify lymphoma. Serial ultrasound delays diagnosis. Corticosteroids can shrink lymphoma temporarily and make pathology difficult to interpret.",
    "id": 263
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 29,
    "question": "A 58-year-old woman has fatigue, and the evaluation shows a hemoglobin of 10.4 g/dL, mean corpuscular volume of 75 fL and ferritin of 11 ng/mL. What is the most appropriate next step?",
    "options": {
      "A": "Prescribe an antidepressant and reassess in six weeks for improvement in energy",
      "B": "Check an antinuclear antibody and rheumatoid factor to look for connective tissue disease",
      "C": "Evaluate for a gastrointestinal source of blood loss with upper and lower endoscopy",
      "D": "Begin vitamin B12 injections because fatigue is common in older women"
    },
    "answer": "C",
    "explanation": "Iron deficiency anemia in a postmenopausal woman suggests gastrointestinal blood loss until proven otherwise, so bidirectional endoscopy is indicated. Treating fatigue as depression ignores a measurable cause. Autoimmune markers do not explain a microcytic iron-deficient picture. Vitamin B12 therapy applies to macrocytosis or documented deficiency, not microcytic anemia.",
    "id": 264
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 52-year-old woman with a body mass index of 34 and type 2 diabetes has an ALT of 58 U/L on two visits. Hepatitis serologies are negative. Which next step best stratifies her risk of advanced liver fibrosis?",
    "options": {
      "A": "Percutaneous liver biopsy at the next visit to grade fibrosis directly",
      "B": "Calculate the Fibrosis-4 index from age, AST, ALT, and platelet count",
      "C": "Order magnetic resonance cholangiopancreatography to exclude a biliary cause of the enzyme elevation",
      "D": "Recheck the liver tests in five years with no further assessment planned"
    },
    "answer": "B",
    "explanation": "The Fibrosis-4 index uses routine laboratory values and is the recommended first noninvasive step in a patient with diabetes and persistent aminotransferase elevation. Biopsy is invasive and reserved for cases where noninvasive tests are discordant or indeterminate. Cholangiography addresses a cholestatic pattern, which this hepatocellular pattern does not suggest. Waiting five years ignores her high pretest risk, since annual or biennial reassessment is advised in diabetes.",
    "id": 265
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 64-year-old man with 35 pack-years has a 10 mm solid nodule in the right upper lobe on an incidental chest CT. What is the best next step?",
    "options": {
      "A": "Repeat the chest radiograph in twelve months to look for interval growth",
      "B": "Observe without any follow-up because the nodule is smaller than one centimeter",
      "C": "Obtain PET/CT, repeat CT at three months, or arrange tissue sampling",
      "D": "Start empiric antibiotics and repeat the CT scan in six weeks"
    },
    "answer": "C",
    "explanation": "A solid nodule larger than 8 mm in a high-risk patient requires early definitive evaluation, and the options are PET/CT, CT in three months, or biopsy depending on estimated probability. A chest radiograph is not sensitive enough to follow a nodule. A 10 mm nodule is not low risk merely because it is under a centimeter. Empiric antibiotics are not part of the pathway for an asymptomatic nodule without infectious features.",
    "id": 266
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 38-year-old never-smoking woman has 4 red blood cells per high-power field on a single urinalysis collected the day after her menses. She has no gross hematuria. What is the best next step?",
    "options": {
      "A": "Immediate cystoscopy together with CT urography for a complete upper tract evaluation",
      "B": "Repeat urinalysis timed away from menstruation before any imaging or referral",
      "C": "Urine cytology and urine tumor marker testing as the initial evaluation",
      "D": "Renal biopsy to exclude an underlying glomerular cause of the hematuria"
    },
    "answer": "B",
    "explanation": "Contamination from menstrual blood is a common benign cause, and this patient is low risk by age and smoking history, so repeating the study is appropriate and cystoscopy can wait if it normalizes. Cystoscopy with CT urography is for high-risk patients. Cytology and tumor markers are not recommended in the initial evaluation. Renal biopsy is reserved for proteinuria, casts, or renal impairment, none of which is present.",
    "id": 267
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 70-year-old woman has a 1.8 cm solid isoechoic thyroid nodule with smooth margins on ultrasound and a TSH of 2.0 mIU/L. How should this nodule be managed under American Thyroid Association guidance?",
    "options": {
      "A": "Fine-needle aspiration, since a low-suspicion solid nodule of this size meets the threshold",
      "B": "Radioiodine uptake scan to define whether the nodule is functioning or cold before any cytology is considered",
      "C": "Immediate hemithyroidectomy performed without any preceding cytology or further sampling of the nodule or lymph nodes",
      "D": "Levothyroxine suppression therapy for six months followed by repeat ultrasound imaging"
    },
    "answer": "A",
    "explanation": "A low-suspicion solid isoechoic nodule is sampled at 1.5 cm or larger, and this one measures 1.8 cm. An uptake scan is for patients with a suppressed TSH, and hers is normal. Surgery before cytology is not recommended for a nodule without high-risk features. Suppression therapy does not reliably shrink benign nodules and exposes older patients to bone and rhythm risks.",
    "id": 268
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 59-year-old man has a FIB-4 of 3.1. He has metabolic risk factors and mildly raised aminotransferases. Which recommendation is most appropriate?",
    "options": {
      "A": "Lifestyle counseling alone with repeat Fibrosis-4 calculation in two years, without any further liver testing",
      "B": "Start high-dose vitamin E and reassess liver tests in one year",
      "C": "Hepatology referral and consideration of vibration-controlled transient elastography for confirmation",
      "D": "Repeat the test in six months since the value is probably spurious"
    },
    "answer": "C",
    "explanation": "A FIB-4 above 2.67 indicates high risk of advanced fibrosis and warrants referral, often with elastography for confirmation. Lifestyle advice is necessary but not sufficient, and a two-year interval fits only a low-risk result. Vitamin E is a treatment in selected biopsy-proven cases, not a substitute for risk stratification. Dismissing a high value as spurious delays diagnosis of possible cirrhosis.",
    "id": 269
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 45-year-old woman has an incidentally discovered 3 cm right adrenal mass with an unenhanced attenuation of 35 Hounsfield units. Which test must be obtained before any biopsy or surgery?",
    "options": {
      "A": "Plasma free metanephrines to exclude pheochromocytoma before any biopsy or surgery is considered",
      "B": "Serum prolactin level to look for a coexisting pituitary adenoma or another source of hormone excess",
      "C": "Antinuclear antibody and rheumatoid factor to screen for a coexisting systemic autoimmune disease or vasculitis",
      "D": "Fasting serum gastrin level to evaluate for a gastrin-secreting neuroendocrine tumor"
    },
    "answer": "A",
    "explanation": "An indeterminate adrenal mass above 10 Hounsfield units needs biochemical exclusion of pheochromocytoma, because manipulating an unrecognized tumor can precipitate a hypertensive crisis. Prolactin is relevant to pituitary evaluation. Autoantibodies are unrelated to adrenal masses. Gastrin testing addresses gastrinoma and has no role in adrenal incidentaloma evaluation.",
    "id": 270
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 66-year-old man has painless gross hematuria for two days and 40 pack-years of smoking. Urine culture is negative. What is the most appropriate evaluation?",
    "options": {
      "A": "Observation with a repeat urinalysis in one year since bleeding has stopped",
      "B": "Stop his aspirin and reassess for any recurrent bleeding in three months",
      "C": "Cystoscopy and CT urography to evaluate the bladder and the upper urinary tract",
      "D": "Renal ultrasound alone, since it avoids radiation and contrast exposure in older adults"
    },
    "answer": "C",
    "explanation": "Painless gross hematuria in an older smoker is bladder or upper tract urothelial cancer until proven otherwise, and the standard evaluation is cystoscopy with cross-sectional upper tract imaging. Observation delays diagnosis. Antiplatelet therapy never explains hematuria and should not be used to defer evaluation. Ultrasound alone cannot adequately evaluate the bladder mucosa or the ureters.",
    "id": 271
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 49-year-old woman has an ALT of 45 U/L and AST of 40 U/L on two occasions. She takes no medications, drinks rarely, and has a body mass index of 32. Viral serologies and iron studies are normal. Which diagnosis is most likely?",
    "options": {
      "A": "Primary biliary cholangitis, which typically produces a cholestatic enzyme pattern in middle-aged women",
      "B": "Wilson disease, a rare copper storage disorder with low ceruloplasmin and neuropsychiatric features",
      "C": "Autoimmune hepatitis, usually with higher aminotransferases and a raised immunoglobulin G level",
      "D": "Metabolic dysfunction-associated steatotic liver disease related to obesity and insulin resistance"
    },
    "answer": "D",
    "explanation": "Obesity with persistent mild hepatocellular enzyme elevation and negative viral and iron studies is most commonly steatotic liver disease. Primary biliary cholangitis presents with a cholestatic pattern and raised alkaline phosphatase. Wilson disease is rare and is considered mainly in patients under 40 with low ceruloplasmin or neuropsychiatric signs. Autoimmune hepatitis typically shows higher aminotransferases and raised immunoglobulin G with positive autoantibodies.",
    "id": 272
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 30,
    "question": "A 72-year-old woman with a CT-detected 5 mm solid pulmonary nodule has no smoking history or other risk factors. What follow-up does the Fleischner guideline recommend?",
    "options": {
      "A": "CT at three months and then annually for five years thereafter",
      "B": "No routine follow-up is needed for this low-risk small solid nodule",
      "C": "PET/CT performed immediately to characterize the nodule metabolically",
      "D": "Bronchoscopy with transbronchial biopsy to obtain a tissue diagnosis"
    },
    "answer": "B",
    "explanation": "A single solid nodule under 6 mm in a low-risk patient needs no routine surveillance because the probability of cancer is well below one percent. Frequent CT scans add radiation and false positives with no benefit. PET/CT is not sensitive for nodules this small and is meant for larger lesions. Bronchoscopic biopsy would expose her to procedural risk for a finding with an extremely low cancer risk.",
    "id": 273
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 48-year-old woman with a BMI of 35 has irregular heavy periods for six months. Pregnancy test is negative and hemoglobin is 10.4 g/dL. What is the best next step in evaluation?",
    "options": {
      "A": "Repeat the pregnancy test in two weeks to confirm the result",
      "B": "Prescribe tranexamic acid and treat the bleeding without any further testing",
      "C": "Order serum follicle-stimulating hormone to confirm that she has entered menopause",
      "D": "Perform an endometrial biopsy to exclude hyperplasia or endometrial cancer"
    },
    "answer": "D",
    "explanation": "Abnormal bleeding at age 45 or older, especially with obesity and unopposed estrogen risk, requires endometrial sampling to exclude hyperplasia or cancer before treatment. Repeating a negative pregnancy test adds nothing. Tranexamic acid treats bleeding but would be premature before tissue evaluation. Follicle-stimulating hormone fluctuates widely in perimenopause, does not diagnose menopause reliably, and does not address the cancer risk.",
    "id": 274
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 29-year-old woman who smokes 10 cigarettes daily and has migraine with visual aura wants reliable contraception. Which method is most appropriate?",
    "options": {
      "A": "Combined hormonal contraceptive pill using a low estrogen dose to limit risk",
      "B": "Transdermal combined hormonal patch, which avoids first-pass hepatic metabolism of the estrogen",
      "C": "Combined vaginal ring used continuously to reduce hormone-free interval symptoms",
      "D": "Levonorgestrel intrauterine device placed in the office after pregnancy is excluded"
    },
    "answer": "D",
    "explanation": "Migraine with aura is a category 4 condition for any estrogen-containing method because of stroke risk, so the pill, the patch, and the ring are all unacceptable regardless of dose or delivery route. The levonorgestrel intrauterine device carries no estrogen, is highly effective, and is safe with migraine and smoking.",
    "id": 275
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 24-year-old woman weighing 105 kg presents four days after unprotected intercourse and wants emergency contraception. Which option is most effective for her?",
    "options": {
      "A": "Levonorgestrel 1.5 mg orally as a single dose today, which works equally well at any body weight",
      "B": "Two doses of a combined oral contraceptive taken twelve hours apart, starting within seventy-two hours of intercourse",
      "C": "Copper intrauterine device placement, which works regardless of body weight or timing",
      "D": "Wait and perform a pregnancy test in two weeks' time"
    },
    "answer": "C",
    "explanation": "The copper intrauterine device is the most effective emergency method at any weight within five days and is not affected by body mass index. Levonorgestrel loses efficacy at higher weights and is labeled for use within seventy-two hours. The combined pill regimen is less effective and causes more nausea than the dedicated options. Waiting forgoes a highly effective, time-sensitive intervention.",
    "id": 276
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 61-year-old woman has one episode of vaginal spotting. She has been postmenopausal for ten years and takes no hormones. Transvaginal ultrasound shows an endometrial thickness of 3 mm. What is the most appropriate management?",
    "options": {
      "A": "Immediate hysterectomy for presumed early endometrial malignancy without any further tests or tissue sampling",
      "B": "Reassurance, since an endometrial thickness of 4 mm or less carries very low cancer risk",
      "C": "Begin cyclic medroxyprogesterone acetate for presumed atrophic endometrial bleeding and review in three months",
      "D": "Dilation and curettage under general anesthesia to obtain tissue diagnosis in every such patient"
    },
    "answer": "B",
    "explanation": "In postmenopausal bleeding an endometrial thickness of 4 mm or less on transvaginal ultrasound has a very low likelihood of endometrial cancer, so biopsy can be deferred, with return for recurrence. Hysterectomy is excessive without tissue diagnosis. Progestin therapy treats neither the cause nor the concern. Dilation and curettage is an invasive procedure not needed when a thin endometrium is documented.",
    "id": 277
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 15-year-old girl has had heavy periods lasting eight days since menarche, frequent nosebleeds, a hemoglobin of 8.9 g/dL, and a ferritin of 5 ng/mL. What is the most likely underlying diagnosis to evaluate?",
    "options": {
      "A": "Polycystic ovary syndrome, producing irregular cycles with clinical or biochemical androgen excess features",
      "B": "Primary ovarian insufficiency, causing sparse cycles and persistently high gonadotropin levels in young women",
      "C": "Von Willebrand disease, an inherited bleeding disorder causing mucosal and menstrual bleeding",
      "D": "Endometrial polyp, a structural lesion usually found in older reproductive-aged women"
    },
    "answer": "C",
    "explanation": "Heavy bleeding since menarche with mucosal bleeding such as epistaxis and significant anemia strongly suggests an inherited bleeding disorder, and von Willebrand disease is the most common. Polycystic ovary syndrome produces irregular, usually not hemorrhagic, cycles with androgen features. Ovarian insufficiency causes amenorrhea or sparse cycles. Polyps are uncommon at this age and do not explain nosebleeds.",
    "id": 278
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 53-year-old woman with an intact uterus has severe hot flashes, is 2 years past her last menses, and has no contraindications. Which regimen is most appropriate for hormone therapy?",
    "options": {
      "A": "Oral conjugated estrogen alone without any progestogen in her regimen, to be reviewed in one year",
      "B": "Estradiol plus a progestogen such as micronized progesterone to protect the endometrium",
      "C": "Low-dose vaginal estrogen cream only, applied twice weekly for her hot flashes and night sweats",
      "D": "Testosterone cream alone applied daily to relieve the vasomotor symptoms"
    },
    "answer": "B",
    "explanation": "A woman with a uterus who takes systemic estrogen needs a progestogen to prevent endometrial hyperplasia and cancer. Estrogen alone is reserved for women without a uterus. Low-dose vaginal estrogen treats genitourinary symptoms but does not reliably relieve systemic vasomotor symptoms. Testosterone is not an approved treatment for hot flashes and carries its own adverse effects.",
    "id": 279
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 36-year-old woman has regular heavy menstrual bleeding with normal ultrasound and wants to avoid pregnancy for several years. She has no contraindications to any method. Which is the most effective medical therapy to reduce blood loss?",
    "options": {
      "A": "Levonorgestrel 52 mg intrauterine system, which also provides long-term contraception",
      "B": "Ibuprofen taken during each menstrual period to reduce prostaglandin-mediated bleeding and cramping",
      "C": "Depot medroxyprogesterone acetate injected every twelve weeks to produce amenorrhea and reduce bleeding",
      "D": "Tranexamic acid taken daily for the entire menstrual cycle to reduce heavy bleeding"
    },
    "answer": "A",
    "explanation": "The levonorgestrel intrauterine system lowers menstrual blood loss by about 70 to 90 percent and also provides contraception. Nonsteroidal anti-inflammatory drugs reduce loss by a smaller margin. Depot medroxyprogesterone acetate commonly causes irregular bleeding early and is not the most effective for heavy bleeding. Tranexamic acid is taken only during bleeding days, not daily through the cycle, and gives a smaller reduction.",
    "id": 280
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 22-year-old woman has six menses per year, acne, and hirsutism. Thyroid-stimulating hormone, prolactin, and 17-hydroxyprogesterone are normal. What is the best first-line treatment for her cycle irregularity and androgen symptoms if she does not want pregnancy?",
    "options": {
      "A": "Combined oral contraceptive to regulate cycles and reduce androgen effects",
      "B": "Letrozole given to induce ovulation and improve cycle regularity in women desiring pregnancy now",
      "C": "Clomiphene citrate to induce ovulation in anovulatory patients who are seeking pregnancy soon",
      "D": "Spironolactone alone for hirsutism and acne, without any form of reliable contraception"
    },
    "answer": "A",
    "explanation": "A combined oral contraceptive regulates cycles, protects the endometrium, and reduces androgen effects in polycystic ovary syndrome. Letrozole and clomiphene are ovulation induction drugs for patients seeking pregnancy. Spironolactone can treat hirsutism but is teratogenic, so it is not given alone without effective contraception.",
    "id": 281
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 31,
    "question": "A 41-year-old woman with epilepsy is taking carbamazepine and requests contraception. Which choice is the most effective and appropriate?",
    "options": {
      "A": "Combined oral contraceptive taken daily at the same time, with a hormone-free week each month",
      "B": "Progestin-only pill taken daily within a strict three-hour window to maintain its effect",
      "C": "Etonogestrel implant placed in the upper arm and replaced after three years of use",
      "D": "Levonorgestrel intrauterine device, which acts locally in the uterine cavity"
    },
    "answer": "D",
    "explanation": "Carbamazepine induces hepatic enzymes and lowers the effectiveness of combined pills, the progestin-only pill, and the implant. The levonorgestrel intrauterine device acts locally and is not weakened by enzyme inducers. Depot medroxyprogesterone acetate would also be acceptable, but the three listed alternatives rely on systemic hormone levels that the anticonvulsant reduces.",
    "id": 282
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 68-year-old man with an IPSS of 18, a prostate volume of 60 mL, and a PSA of 3.5 ng/mL has bothersome urinary symptoms. Which regimen best reduces the risk of progression?",
    "options": {
      "A": "Tadalafil 20 mg once daily taken for both erectile and urinary symptoms",
      "B": "Saw palmetto extract taken twice daily as a plant-based therapy",
      "C": "Tamsulosin alone taken at bedtime to relax prostate smooth muscle",
      "D": "Tamsulosin plus dutasteride to relax smooth muscle and shrink the gland"
    },
    "answer": "D",
    "explanation": "A man with a large prostate and elevated PSA is at risk for progression and retention, and combining an alpha blocker with a 5-alpha reductase inhibitor lowers that risk more than either drug alone. Alpha blockade alone improves symptoms but does not shrink the gland. Saw palmetto has not outperformed placebo. A high daily tadalafil dose exceeds the labeled daily dose and does not alter progression.",
    "id": 283
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 62-year-old man with stable angina who uses sublingual nitroglycerin as needed requests treatment for erectile dysfunction. What is the best advice?",
    "options": {
      "A": "Prescribe sildenafil and tell him to avoid taking sublingual nitroglycerin tablets for the next four hours only",
      "B": "Phosphodiesterase-5 inhibitors are contraindicated with nitrates, so discuss alternative therapies instead",
      "C": "Prescribe tadalafil because it is considered safe in combination with nitrates when taken at low daily doses",
      "D": "Prescribe testosterone gel as a safer alternative for his erectile dysfunction"
    },
    "answer": "B",
    "explanation": "Phosphodiesterase-5 inhibitors combined with any nitrate can cause profound hypotension, and the labeled nitrate-free interval is 24 hours for sildenafil and 48 hours for tadalafil, which is impractical with as-needed nitroglycerin. Tadalafil is not safe with nitrates. Testosterone is only appropriate for confirmed hypogonadism and does not treat vascular erectile dysfunction.",
    "id": 284
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 23-year-old man has dysuria and purulent urethral discharge. Gram stain shows intracellular Gram-negative diplococci. Which treatment is recommended?",
    "options": {
      "A": "Azithromycin 1 g orally once as monotherapy for urethritis, without any ceftriaxone or doxycycline",
      "B": "Ciprofloxacin 500 mg orally twice daily for seven days, chosen for its broad urethral coverage",
      "C": "Ceftriaxone 500 mg intramuscularly once, adding doxycycline if chlamydia is not excluded",
      "D": "Doxycycline 100 mg orally twice daily for seven days alone, without any added intramuscular injection"
    },
    "answer": "C",
    "explanation": "Ceftriaxone 500 mg intramuscularly is the recommended single-dose treatment for uncomplicated gonorrhea, with doxycycline added if chlamydia is not excluded. Azithromycin monotherapy is no longer recommended because of resistance. Fluoroquinolones are not recommended given widespread resistance. Doxycycline treats chlamydia but is not adequate for gonorrhea on its own.",
    "id": 285
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 16-year-old boy presents 2 hours after sudden onset of severe left testicular pain with nausea. The left testis is high riding and the cremasteric reflex is absent. What is the next step?",
    "options": {
      "A": "Immediate urology consultation for emergency surgical exploration of the testis",
      "B": "Oral antibiotics for presumed epididymitis with outpatient follow-up in two days",
      "C": "Scrotal ultrasound scheduled for the next morning before deciding on therapy",
      "D": "Reassurance and nonsteroidal anti-inflammatory drugs with return precautions if pain persists"
    },
    "answer": "A",
    "explanation": "The classic presentation of torsion calls for emergency surgical exploration, since salvage rates fall sharply after about 6 hours. Antibiotics are for epididymitis, which has gradual onset and preserved reflexes. Delaying imaging until morning risks testicular loss. Anti-inflammatory drugs and reassurance would miss a surgical emergency.",
    "id": 286
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 59-year-old man has taken finasteride 5 mg for 18 months. His PSA was 3.6 ng/mL before treatment and is now 3.0 ng/mL. How should this value be interpreted?",
    "options": {
      "A": "Reassuring, because the value fell from baseline and remains under the usual screening threshold of four",
      "B": "Unreliable on this drug, so prostate-specific antigen testing should be permanently abandoned for him",
      "C": "Concerning, because roughly half of baseline is expected and the doubled value exceeds baseline",
      "D": "Expected, because five-alpha reductase inhibitors do not change PSA at all"
    },
    "answer": "C",
    "explanation": "Five-alpha reductase inhibitors lower PSA by about half after 6 to 12 months, so his expected value is near 1.8 ng/mL, and a measured 3.0 corresponds to about 6.0 when doubled, well above his baseline, which warrants evaluation for prostate cancer. A drop that is smaller than expected is not reassuring. PSA stays useful on therapy when interpreted with this adjustment. These drugs clearly change PSA, so claiming no effect is false.",
    "id": 287
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 54-year-old man with fatigue and low libido has a total testosterone of 210 ng/dL on one morning sample. What is the best next step?",
    "options": {
      "A": "Start testosterone gel immediately because the symptoms and the low value agree",
      "B": "Repeat an early morning total testosterone and check gonadotropins if it is low",
      "C": "Order pituitary MRI first to exclude a sellar mass before repeating",
      "D": "Reassure him that this value is normal aging and needs no testing"
    },
    "answer": "B",
    "explanation": "Diagnosis requires two low morning measurements, followed by gonadotropins to classify primary versus secondary disease. Starting treatment on a single value risks treating a transient fluctuation. Pituitary imaging is for markedly low values or suspected pituitary disease and comes after confirmation. Calling a symptomatic low value normal aging dismisses a treatable condition.",
    "id": 288
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 66-year-old man has acute urinary retention after taking a cold medicine containing pseudoephedrine. A catheter drains 800 mL. What should be done before attempting a catheter-free trial?",
    "options": {
      "A": "Start tamsulosin and stop the decongestant before a catheter-free voiding trial",
      "B": "Place a permanent suprapubic catheter to prevent any further retention episodes",
      "C": "Start oxybutynin to calm the overactive bladder before the voiding trial",
      "D": "Perform immediate transurethral resection of the prostate during this admission"
    },
    "answer": "A",
    "explanation": "An alpha blocker started a few days before the voiding trial increases the chance of success, and removing the precipitating drug is essential. A permanent catheter is premature. An anticholinergic would worsen retention. Surgery is considered only after failed trials or recurrent retention.",
    "id": 289
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 29-year-old man is diagnosed with early syphilis, primary stage, with a painless chancre. Which treatment is correct?",
    "options": {
      "A": "Doxycycline 100 mg orally twice daily for seven days total, as for chlamydial urethritis",
      "B": "Ceftriaxone 500 mg given intramuscularly as a single dose, as for uncomplicated gonorrhea",
      "C": "Azithromycin 1 g orally as a single dose today, as for uncomplicated chlamydia",
      "D": "Benzathine penicillin G 2.4 million units intramuscularly as a single dose"
    },
    "answer": "D",
    "explanation": "A single intramuscular dose of benzathine penicillin G is the treatment for primary, secondary, and early latent syphilis. Doxycycline is an alternative only in penicillin allergy, and a 7-day course is the chlamydia regimen, not the syphilis regimen. Ceftriaxone 500 mg is the gonorrhea dose. Azithromycin is not recommended because of resistance.",
    "id": 290
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 32,
    "question": "A 28-year-old man with sexually acquired epididymitis has a scrotal ultrasound confirming inflammation. He is at risk for gonorrhea and chlamydia. Which regimen is preferred?",
    "options": {
      "A": "Levofloxacin 500 mg daily alone for ten days, relying on its broad gram-negative coverage",
      "B": "Ceftriaxone 500 mg intramuscularly plus doxycycline 100 mg twice daily for ten days",
      "C": "Amoxicillin 500 mg three times daily for ten days, relying on its coverage of common pathogens",
      "D": "Nitrofurantoin 100 mg twice daily for seven days, chosen because it concentrates well in urine"
    },
    "answer": "B",
    "explanation": "In a sexually active man under 35 the likely pathogens are gonorrhea and chlamydia, which ceftriaxone plus doxycycline cover. Levofloxacin alone targets enteric organisms and is used in older men or those practicing insertive anal sex. Amoxicillin does not reliably cover these organisms. Nitrofurantoin reaches only the bladder and does not penetrate the epididymis.",
    "id": 291
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 3-week-old full-term boy has a rectal temperature of 38.3 degrees C at home. He looks well and is feeding normally. What is the most appropriate management?",
    "options": {
      "A": "Acetaminophen and outpatient follow-up in 48 hours if fever persists, with no blood tests or cultures",
      "B": "Urinalysis alone, with discharge home if the result is normal",
      "C": "Full sepsis evaluation including lumbar puncture and admission with empiric parenteral antibiotics",
      "D": "Chest radiograph and oral amoxicillin for presumed pneumonia at home, with a follow-up recheck in three days"
    },
    "answer": "C",
    "explanation": "Febrile neonates 28 days old or younger have a high risk of invasive bacterial infection and herpes simplex virus, and need blood, urine, and cerebrospinal fluid cultures with empiric intravenous antibiotics in the hospital, even if well-appearing. Antipyretic therapy with outpatient follow-up misses serious infection. A urinalysis alone is insufficient. Imaging and oral amoxicillin do not address bacteremia or meningitis.",
    "id": 292
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 9-month-old has 3 days of rhinorrhea, cough, and wheezing with mild tachypnea and an oxygen saturation of 96 percent. He is feeding well. Which management is recommended?",
    "options": {
      "A": "Nebulized albuterol every four hours to relieve the wheezing and shorten the illness course",
      "B": "Supportive care with nasal suctioning, hydration, and return precautions",
      "C": "Oral dexamethasone daily for five days to reduce airway inflammation and prevent hospital admission",
      "D": "Amoxicillin for ten days to prevent secondary bacterial infection after the viral illness"
    },
    "answer": "B",
    "explanation": "This is typical viral bronchiolitis, and the guideline recommends supportive care without routine bronchodilators, corticosteroids, or antibiotics, since none improves outcomes. Albuterol is not routinely beneficial in infants with bronchiolitis. Dexamethasone does not shorten illness in this setting. Antibiotics have no role without evidence of bacterial infection.",
    "id": 293
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 2-year-old has a barking cough, hoarseness, and mild stridor only when crying. He is alert and has no retractions. What is the best treatment?",
    "options": {
      "A": "A single oral dose of dexamethasone 0.6 mg per kg",
      "B": "Inhaled albuterol with chest physiotherapy to clear the airway",
      "C": "Cool mist therapy and observation alone at home",
      "D": "Intravenous antibiotics and hospital admission for presumed bacterial infection"
    },
    "answer": "A",
    "explanation": "Croup of any severity benefits from a single dose of corticosteroid, and dexamethasone 0.6 mg per kg lasts through the course of illness. Albuterol treats bronchospasm, which is not the problem here. Cool mist has not been shown to help. Croup is viral, so antibiotics and admission are unnecessary when the child is well-appearing without distress.",
    "id": 294
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 4-year-old with fever, ear pain, and a bulging tympanic membrane has no allergies and took no antibiotics recently. Which first-line treatment is appropriate?",
    "options": {
      "A": "Azithromycin given as a single dose for pneumococcal coverage",
      "B": "Amoxicillin-clavulanate for fourteen days as the first-line regimen",
      "C": "Ciprofloxacin ear drops applied twice daily to the affected ear",
      "D": "High-dose amoxicillin for seven days with analgesia for pain"
    },
    "answer": "D",
    "explanation": "Acute otitis media is treated first with high-dose amoxicillin at 80 to 90 mg per kg per day, and a 7-day course fits a child aged 2 to 5 with mild to moderate disease. Azithromycin is weak because of pneumococcal resistance. Amoxicillin-clavulanate is reserved for recent amoxicillin use, conjunctivitis, or treatment failure. Ear drops treat otitis externa or tubes with drainage, not acute otitis media with intact membrane.",
    "id": 295
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 15-month-old girl has a fever of 39.5 degrees C for 2 days without another source. A catheterized urinalysis shows many white blood cells and positive nitrite, and culture grows Escherichia coli at 100,000 colonies per mL. After treatment, what imaging is recommended?",
    "options": {
      "A": "Renal and bladder ultrasound to look for obstruction or anatomic abnormality",
      "B": "Immediate voiding cystourethrogram to screen for vesicoureteral reflux before any other imaging is done",
      "C": "Computed tomography of the abdomen and pelvis with intravenous contrast to define the anatomy",
      "D": "No imaging unless fever or urinary symptoms recur after treatment, since the first infection is common"
    },
    "answer": "A",
    "explanation": "After a first febrile urinary tract infection in a child 2 to 24 months, a renal and bladder ultrasound looks for obstruction and anatomic abnormality. A voiding cystourethrogram is reserved for an abnormal ultrasound or recurrent febrile infection. Computed tomography exposes the child to unneeded radiation. Skipping imaging would miss structural disease that changes management.",
    "id": 296
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 4-year-old has had fever for 6 days, bilateral conjunctival injection without discharge, cracked red lips, a diffuse rash, and swollen hands. Which treatment should be started?",
    "options": {
      "A": "Oral amoxicillin for presumed bacterial infection with a clinic recheck in three days if fever persists",
      "B": "Intravenous immune globulin and aspirin, with echocardiography to assess the coronaries",
      "C": "Oral prednisone alone for five days, then reassess the fever and rash at a follow-up clinic visit",
      "D": "Intravenous acyclovir while awaiting results of viral cultures"
    },
    "answer": "B",
    "explanation": "This child meets criteria for Kawasaki disease, and prompt intravenous immune globulin 2 g per kg with aspirin lowers the risk of coronary artery aneurysms, with echocardiography to assess the coronaries. Amoxicillin does not treat the vasculitis. Steroids alone are not standard first-line. Acyclovir treats herpes infections and does not apply here.",
    "id": 297
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 7-year-old has 12 days of nasal congestion and daytime cough with no improvement and low-grade fever. There is no periorbital swelling. What is the best management?",
    "options": {
      "A": "Computed tomography of the sinuses to confirm the diagnosis first before any treatment is chosen",
      "B": "Oral dexamethasone for five days to reduce mucosal inflammation and speed symptom resolution",
      "C": "Over-the-counter cough and cold medication for symptom relief in all children with sinus symptoms",
      "D": "Amoxicillin with or without clavulanate as first-line antibiotic therapy"
    },
    "answer": "D",
    "explanation": "Symptoms lasting more than 10 days without improvement meet criteria for acute bacterial sinusitis, and amoxicillin with or without clavulanate is first-line. Imaging is not needed for uncomplicated disease and is reserved for suspected orbital or intracranial complications. Systemic steroids have no role. Cough and cold products are not recommended in young children and do not treat bacterial infection.",
    "id": 298
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 6-year-old boy has nightly bedwetting 4 nights per week since he was a toddler, with normal daytime function and urinalysis. The family is motivated. Which treatment has the highest sustained cure rate?",
    "options": {
      "A": "Enuresis alarm used nightly for two to three months",
      "B": "Imipramine at bedtime for several months to reduce nocturnal bladder contractions",
      "C": "Desmopressin tablets at bedtime for as long as the child needs them",
      "D": "Fluid restriction alone with no other behavioral or medical intervention"
    },
    "answer": "A",
    "explanation": "The enuresis alarm has the best long-term cure rate in motivated families, because it conditions waking to bladder fullness. Desmopressin works quickly but symptoms return when stopped. Imipramine carries cardiac toxicity and is no longer favored. Fluid restriction alone does not change nocturnal bladder control meaningfully.",
    "id": 299
  },
  {
    "domain": "symptom_algorithms",
    "chapter": 33,
    "question": "A 14-year-old boy diagnosed with ADHD by parent and teacher rating scales has an inability to focus and impaired grades. Which is a recommended approach under American Academy of Pediatrics guidance?",
    "options": {
      "A": "Behavioral therapy alone, with no medication offered at any age, even when symptoms impair function at home",
      "B": "Daily benzodiazepine to calm hyperactivity and improve concentration at school, started before any behavioral assessment",
      "C": "FDA-approved ADHD medication, usually a stimulant, with the adolescent's assent and behavioral support",
      "D": "Herbal supplements as first-line therapy for adolescents with ADHD"
    },
    "answer": "C",
    "explanation": "For adolescents the guideline recommends FDA-approved medication with the youth's assent, and stimulants are the first-line class, ideally combined with training and school supports. Behavioral therapy alone is the preferred starting point mainly for ages 4 to 5. Benzodiazepines do not treat inattention and carry dependence risk. Herbal products lack efficacy data.",
    "id": 300
  }
];
