// CELPIP Writing Task 2 — "Responding to Survey Questions", second bank (102).
// Titles and topics follow the user's reference list (#1–62, #69–88, #117–136,
// same order; #63–68 and #89–116 were not in the screenshots). #1 is the
// user's reference question word for word; Claude wrote the rest at the user's
// request, in the same exam style: who is asking and why, the two sides, then
// the request to complete a survey — followed by Option A and Option B.
export const WRITING_SURVEY = [
  {
    title: 'Lobby or Door Delivery',
    topic: 'Home & Housing',
    prompt: "Your apartment building manager is surveying residents about the building's food delivery policy. Currently, food delivery drivers are allowed to enter the building and deliver orders directly to each apartment door. However, some residents have raised concerns about security and noise from frequent deliveries, especially in the evenings. They suggest that all food deliveries should be left at the front lobby desk instead. Other residents feel that door-to-door delivery is more convenient, especially for elderly tenants or those with young children. The building manager has asked all residents to complete a survey.",
    options: [
      'Food delivery drivers should leave all orders at the front lobby desk.',
      'Food delivery drivers should continue to deliver orders directly to apartment doors.',
    ],
  },
  {
    title: 'Studio Space or Gear',
    topic: 'Leisure & Culture',
    prompt: 'Your local community arts centre has received a grant to support young musicians and artists. The board can use the money in one of two ways. Some members want to rent a larger studio space where artists can rehearse, record and hold small performances. Others believe the centre already has enough room and that the money should buy new equipment, such as microphones, amplifiers, cameras and lighting, which members could borrow for free. The board has asked all members to complete a survey.',
    options: [
      'The centre should use the grant to rent a larger studio space.',
      'The centre should use the grant to buy new equipment for members to borrow.',
    ],
  },
  {
    title: 'Paper or QR Menus',
    topic: 'Food & Dining',
    prompt: 'A popular family restaurant in your neighbourhood is reviewing how it presents its menu. During the pandemic, the restaurant replaced paper menus with QR codes that customers scan with their phones. The owner says this saves printing costs and makes it easy to update prices. However, several regular customers, especially seniors, have complained that the QR codes are difficult to use and that reading a menu on a small screen spoils the dining experience. The owner has asked customers to complete a short survey.',
    options: [
      'The restaurant should bring back printed paper menus.',
      'The restaurant should continue to use QR code menus only.',
    ],
  },
  {
    title: 'Co-Op Membership Fee',
    topic: 'Money & Shopping',
    prompt: "Your neighbourhood grocery co-operative needs extra money to repair its building and keep its shelves stocked. The co-op's board is considering two plans. The first is to raise the annual membership fee from $40 to $70, while keeping the prices of groceries the same. The second is to keep the membership fee unchanged but add a small markup of about 5% to every product sold in the store. The board has asked all members to complete a survey before the annual meeting.",
    options: [
      'The co-op should raise the annual membership fee and keep product prices the same.',
      'The co-op should keep the membership fee the same and slightly raise product prices.',
    ],
  },
  {
    title: 'AI Reply Suggestions',
    topic: 'Technology & Online',
    prompt: 'The company you work for is updating its internal email and messaging system. The new version includes a feature that uses artificial intelligence to suggest complete replies, which employees can send with a single click. Supporters say the feature would save a great deal of time on routine messages. Critics worry that it would make communication sound impersonal and that staff might send suggested replies without reading them carefully. The IT department has asked all employees to complete a survey.',
    options: [
      'The company should turn on AI reply suggestions for all employees.',
      'The company should keep the AI reply feature turned off.',
    ],
  },
  {
    title: 'Breakfast or Airport Shuttle',
    topic: 'Travel & Transport',
    prompt: "A mid-sized hotel near your city's downtown wants to attract more guests and plans to add one free service. The manager is considering a complimentary hot breakfast served every morning in the lobby, or a free shuttle that would take guests to and from the airport every hour. Breakfast would appeal to families and tourists, while the shuttle would mainly help business travellers and visitors without a car. The manager has asked recent guests to complete an online survey.",
    options: [
      'The hotel should offer a free hot breakfast every morning.',
      'The hotel should offer a free airport shuttle service.',
    ],
  },
  {
    title: 'Trainer or Cardio Machines',
    topic: 'Health & Wellness',
    prompt: 'Your local fitness centre has money in its budget for one improvement this year. The first idea is to hire a full-time personal trainer who would give members free fitness assessments and design exercise programs for them. The second idea is to replace the old treadmills and bikes with a set of modern cardio machines, as members often have to wait for equipment during busy hours. The manager has asked all members to complete a survey.',
    options: [
      'The fitness centre should hire a full-time personal trainer.',
      'The fitness centre should buy new cardio machines.',
    ],
  },
  {
    title: 'Homework or Reading Time',
    topic: 'Education & Learning',
    prompt: "The elementary school in your area is reviewing its homework policy. At the moment, students receive about 30 minutes of written homework every evening in subjects such as math and spelling. Some teachers suggest replacing all written homework with 30 minutes of free reading, where children choose their own books and parents simply sign a reading log. Others believe regular written practice is needed to build basic skills. The principal has asked parents to complete a survey.",
    options: [
      'The school should keep daily written homework.',
      'The school should replace written homework with daily reading time.',
    ],
  },
  {
    title: 'Carpet or Vinyl Flooring',
    topic: 'Home & Housing',
    prompt: 'The property management company of your apartment building is planning to replace the worn-out flooring in the hallways of every floor. The company is choosing between new carpet and vinyl flooring. Carpet would reduce noise and make the hallways feel warmer, but it stains easily and is harder to clean. Vinyl is cheaper to maintain and more hygienic, but it may make footsteps and voices louder. The management company has asked tenants to complete a survey.',
    options: [
      'The hallways should be covered with new carpet.',
      'The hallways should be covered with vinyl flooring.',
    ],
  },
  {
    title: 'Surprise or Planned Party',
    topic: 'Family & Friends',
    prompt: "Your family is organizing a celebration for your grandmother's 80th birthday next month. Some relatives want to hold a surprise party, arguing that it would make the day truly special and memorable for her. Others believe it would be better to plan the party together with her, so that she can choose the guests, the food and the location, and avoid any stress or shock. Your cousin, who is coordinating the event, has asked everyone in the family to share their opinion in a quick online survey.",
    options: [
      'The family should organize a surprise party.',
      'The family should plan the party together with Grandmother.',
    ],
  },
  {
    title: 'In-Person or Online Training',
    topic: 'Work & Career',
    prompt: 'Your company is introducing a new customer management system, and every employee must complete a two-day training course. The training department can either hold the course in person at head office, with a trainer who can answer questions directly, or offer it online as a series of recorded lessons that staff can complete at their own pace over two weeks. The in-person option would require some employees to travel. Human Resources has asked all staff to complete a survey.',
    options: [
      'The training should be held in person at head office.',
      'The training should be offered online so staff can complete it at their own pace.',
    ],
  },
  {
    title: 'Gallery Photography Rule',
    topic: 'Leisure & Culture',
    prompt: "The art gallery in your city is reviewing its photography policy. Currently, visitors are not allowed to take photos anywhere in the gallery. Some staff members believe photography should be allowed without flash, because visitors' photos shared on social media would promote the gallery for free. Others argue that people taking pictures block the view of other visitors and distract them from enjoying the art. The gallery director has asked members and visitors to complete a survey.",
    options: [
      'The gallery should allow visitors to take photos without flash.',
      'The gallery should keep its ban on photography.',
    ],
  },
  {
    title: 'Communal or Private Tables',
    topic: 'Food & Dining',
    prompt: 'A new café is opening in your neighbourhood, and the owners are deciding how to arrange the seating area. One option is to install several long communal tables, where strangers sit side by side, which encourages conversation and fits more customers. The other option is to use small private tables for two to four people, which offer more privacy but seat fewer guests. The owners have asked local residents to complete a survey on their website.',
    options: [
      'The café should use long communal tables.',
      'The café should use small private tables.',
    ],
  },
  {
    title: 'Insurance Deductible Choice',
    topic: 'Money & Shopping',
    prompt: "Your employer provides a group car insurance plan for staff and is renewing the contract for next year. Employees can be offered one of two plans. The first has a low monthly premium but a high deductible of $1,000, meaning drivers pay more themselves if they make a claim. The second has a higher monthly premium but a low deductible of $250. The company can only offer one plan to everyone, so the benefits team has asked all employees to complete a survey.",
    options: [
      'The company should choose the plan with a low premium and a high deductible.',
      'The company should choose the plan with a higher premium and a low deductible.',
    ],
  },
  {
    title: 'Binge or Weekly Release',
    topic: 'Technology & Online',
    prompt: 'A Canadian streaming service is deciding how to release its new original drama series. The company could release all ten episodes on the same day, so that viewers can watch the entire season at once. Alternatively, it could release one episode every week, which would build excitement over time and keep people talking about the show for longer. The streaming service has asked its subscribers to complete a short survey.',
    options: [
      'The service should release all episodes on the same day.',
      'The service should release one new episode every week.',
    ],
  },
  {
    title: 'Route Coverage or Frequency',
    topic: 'Travel & Transport',
    prompt: "Your city's transit authority has a limited budget to improve bus service next year. It can either expand coverage by adding new routes to neighbourhoods that currently have no bus service, or it can increase frequency on existing busy routes so that buses arrive every 10 minutes instead of every 20. Residents in outer areas want new routes, while regular commuters want shorter waits. The transit authority has asked residents to complete a survey.",
    options: [
      'The city should add new bus routes to reach more neighbourhoods.',
      'The city should increase the frequency of buses on existing routes.',
    ],
  },
  {
    title: 'Sauna or Stretching Area',
    topic: 'Health & Wellness',
    prompt: 'Your community recreation centre has an unused room next to the change rooms and wants to turn it into a new facility. The first proposal is to install a sauna where members can relax after exercising. The second is to create a stretching and mobility area with mats, foam rollers and balance equipment, which could also be used for small yoga classes. The recreation centre has asked its members to complete a survey.',
    options: [
      'The room should be turned into a sauna.',
      'The room should be turned into a stretching and mobility area.',
    ],
  },
  {
    title: 'Recorded or Live Lectures',
    topic: 'Education & Learning',
    prompt: 'The local college you attend is reviewing how it delivers large first-year lectures. One proposal is to replace live lectures with recorded video lessons that students can watch at any time, while keeping small tutorial groups in person. The other proposal is to keep live lectures on campus, where students can ask questions and interact with the instructor. The college administration has asked students to complete a survey.',
    options: [
      'The college should replace large lectures with recorded video lessons.',
      'The college should continue to hold live lectures on campus.',
    ],
  },
  {
    title: 'Parking or Bike Storage',
    topic: 'Home & Housing',
    prompt: "Your condominium building has an unused area in the underground garage. The condo board is deciding how to use it. One option is to create six additional parking spaces, which could be rented to residents who own a second car or who have visitors. The other is to build a secure bike storage room with racks and a repair station, since more residents now cycle to work. The condo board has asked all owners to complete a survey.",
    options: [
      'The area should be used for additional parking spaces.',
      'The area should be used for a secure bike storage room.',
    ],
  },
  {
    title: 'Anniversary Trip or Album',
    topic: 'Family & Friends',
    prompt: "Your parents' 40th wedding anniversary is coming up, and you and your siblings want to give them a special gift. One idea is to pay for a week-long trip to a destination they have always wanted to visit. The other idea is to create a professional photo album and video that tells the story of their life together, with messages from friends and family. Your older sister has asked everyone to fill out a quick survey to decide.",
    options: [
      'You should give your parents an anniversary trip.',
      'You should give your parents a photo album and video.',
    ],
  },
  {
    title: 'Classic or Recent Films',
    topic: 'Leisure & Culture',
    prompt: "Your city's public library hosts a free movie night every Friday. The organizers are planning next season's program. Some members of the committee want to show classic films from past decades, which many people have never seen on a big screen. Others believe recent films released in the last two or three years would attract larger audiences, especially young people. The library has asked patrons to complete a survey.",
    options: [
      'The library should show classic films.',
      'The library should show recent films.',
    ],
  },
  {
    title: 'Seasonal or Year-Round Menu',
    topic: 'Food & Dining',
    prompt: 'A restaurant in your neighbourhood is redesigning its menu. The chef would like to introduce a seasonal menu that changes four times a year, using fresh local ingredients available at each time of year. The manager prefers a year-round menu with the same dishes all the time, so that regular customers can always order their favourites and prices stay stable. The owner has asked regular customers to complete a survey.',
    options: [
      'The restaurant should offer a seasonal menu that changes throughout the year.',
      'The restaurant should keep the same menu all year round.',
    ],
  },
  {
    title: 'Chequing Account Fees',
    topic: 'Money & Shopping',
    prompt: "Your bank is changing the way it charges for chequing accounts. Customers will soon be able to choose only one of two plans. The first plan charges a flat monthly fee of $15 and includes unlimited transactions. The second plan has no monthly fee but charges $1 for every transaction, such as a debit purchase, bill payment or transfer. The bank wants to know which plan most customers prefer and has asked account holders to complete a survey.",
    options: [
      'The bank should offer a flat monthly fee with unlimited transactions.',
      'The bank should offer no monthly fee with a charge for each transaction.',
    ],
  },
  {
    title: 'Autoplay or Manual Play',
    topic: 'Technology & Online',
    prompt: 'A popular video-sharing app is reviewing one of its settings. At the moment, the next video starts playing automatically as soon as the current one ends. Some users like this because it lets them keep watching without touching their phone. Others, including many parents, say autoplay encourages people to spend far more time on the app than they intended. The company is considering turning autoplay off by default and has asked users to complete a survey.',
    options: [
      'The app should keep autoplay turned on by default.',
      'The app should turn autoplay off, so users choose each video themselves.',
    ],
  },
  {
    title: 'Flat or Distance Fares',
    topic: 'Travel & Transport',
    prompt: "Your city's public transit system is reviewing its fare structure. Currently, every trip costs the same flat fare of $3.25, no matter how far a passenger travels. The transit authority is considering distance-based fares, where short trips would cost less and long trips from the suburbs would cost more. Supporters say this is fairer, while critics say it is confusing and would hurt people who live far from downtown. The transit authority has asked riders to complete a survey.",
    options: [
      'The city should keep a flat fare for every trip.',
      'The city should introduce fares based on distance travelled.',
    ],
  },
  {
    title: 'Walk-in or Booked Appointments',
    topic: 'Health & Wellness',
    prompt: 'The medical clinic in your neighbourhood is changing how patients see a doctor. At the moment, patients can simply walk in and wait to be seen, which sometimes means waiting two hours or more. The clinic is considering switching to booked appointments only, which would reduce waiting times but would make it harder to see a doctor on the same day. The clinic manager has asked patients to complete a survey.',
    options: [
      'The clinic should continue to accept walk-in patients.',
      'The clinic should switch to booked appointments only.',
    ],
  },
  {
    title: 'Letter Grades or Comments',
    topic: 'Education & Learning',
    prompt: "Your child's middle school is reviewing how it reports students' progress to families. Currently, report cards show a letter grade, from A to F, for every subject. Some teachers want to replace letter grades with detailed written comments that describe each student's strengths and the areas they need to improve. Others worry that comments are harder to compare and that parents need a clear grade. The school has asked parents to complete a survey.",
    options: [
      'Report cards should continue to show letter grades.',
      'Report cards should show detailed written comments instead of grades.',
    ],
  },
  {
    title: 'Reunion Photos or Interviews',
    topic: 'Family & Friends',
    prompt: 'Your extended family is holding a large reunion this summer, and the organizers want to create a keepsake from the event. One idea is to hire a professional photographer to take group and family portraits throughout the day. The other idea is to record short video interviews with the oldest family members, who would share stories about the family\'s history. The budget allows for only one. The organizers have asked relatives to complete a survey.',
    options: [
      'The family should hire a professional photographer for the reunion.',
      'The family should record video interviews with older relatives.',
    ],
  },
  {
    title: 'Headliner or Local Bands',
    topic: 'Leisure & Culture',
    prompt: "Your town is planning its annual summer music festival. The organizing committee has a fixed budget for performers. It could spend most of the money to book one well-known headliner, which would attract visitors from other cities. Alternatively, it could hire several local bands and musicians, which would support the town's own artists and offer a greater variety of music. The committee has asked residents to complete a survey.",
    options: [
      'The festival should book one famous headliner.',
      'The festival should hire several local bands.',
    ],
  },
  {
    title: 'Coffee Shop Laptop Limits',
    topic: 'Food & Dining',
    prompt: 'A busy coffee shop near your office is facing a problem: many customers use laptops and stay for hours after buying just one drink, so other customers often cannot find a seat. The owner is considering a new rule that limits laptop use to one hour during the busiest times of the day. Some regular customers support this idea, while others say it would drive away students and remote workers. The owner has asked customers to complete a survey.',
    options: [
      'The coffee shop should limit laptop use to one hour during busy times.',
      'The coffee shop should allow customers to use laptops without a time limit.',
    ],
  },
  {
    title: 'Cash Refund or Credit',
    topic: 'Money & Shopping',
    prompt: 'A large clothing store in your area is reviewing its return policy. At the moment, customers who return items receive a full cash refund within 30 days. The store is considering giving store credit instead of cash, but extending the return period to 60 days. The manager says this would reduce losses, but some customers feel store credit is less useful than money. The store has asked customers to complete a survey.',
    options: [
      'The store should keep offering cash refunds within 30 days.',
      'The store should offer store credit with a longer 60-day return period.',
    ],
  },
  {
    title: 'Automatic or Manual Tagging',
    topic: 'Technology & Online',
    prompt: "A photo-sharing website is planning to introduce automatic face recognition, which would tag people in uploaded photos without anyone having to do it by hand. Supporters say this would save time and help users find photos of friends and family. Others are concerned about privacy and prefer the current system, where users tag people themselves and can choose not to. The website has asked its members to complete a survey.",
    options: [
      'The website should tag people in photos automatically.',
      'The website should keep manual tagging by users.',
    ],
  },
  {
    title: 'Seats or Standing Room',
    topic: 'Travel & Transport',
    prompt: "Your city is ordering new trains for its busiest subway line. The design team is deciding how to arrange the inside of the cars. One design would include many seats, making journeys more comfortable, especially for seniors and people travelling long distances. The other design would remove some seats to create more standing room, allowing the train to carry more passengers during rush hour. The transit authority has asked riders to complete a survey.",
    options: [
      'The new trains should have more seats.',
      'The new trains should have more standing room.',
    ],
  },
  {
    title: 'Free Weights or Studio',
    topic: 'Health & Wellness',
    prompt: 'Your workplace has a small fitness room for employees, and the company has agreed to expand it. The space can be used either to add a free-weights area with dumbbells, benches and a squat rack, or to create a group exercise studio for classes such as yoga, Pilates and spinning. Human Resources has asked all employees to complete a survey before making a decision.',
    options: [
      'The company should add a free-weights area.',
      'The company should create a group exercise studio.',
    ],
  },
  {
    title: 'Final Exam or Project',
    topic: 'Education & Learning',
    prompt: 'The high school in your community is reviewing how students are assessed at the end of each course. Currently, most courses end with a two-hour final exam. Some teachers suggest replacing the exam with a major project that students complete over several weeks, which they believe would show deeper understanding. Others feel that exams are fairer and prepare students for university. The school board has asked parents and students to complete a survey.',
    options: [
      'Courses should end with a final exam.',
      'Courses should end with a major project instead of an exam.',
    ],
  },
  {
    title: 'Phones at Family Dinners',
    topic: 'Family & Friends',
    prompt: 'Your family has a tradition of eating dinner together every Sunday. Recently, some family members have been checking their phones during the meal, and your mother has suggested a new rule: everyone must leave their phones in another room until dinner is over. Some relatives agree, but others say they need to be reachable for work or emergencies. Your mother has asked everyone to answer a short family survey.',
    options: [
      'Phones should not be allowed at the table during family dinners.',
      'Family members should be allowed to keep their phones with them during dinner.',
    ],
  },
  {
    title: 'Pottery or Music Room',
    topic: 'Leisure & Culture',
    prompt: 'Your community centre has an empty room that it wants to turn into a creative space. One proposal is to set up a pottery studio with pottery wheels and a kiln for classes and open sessions. The other proposal is to create a music room with a piano, drums and soundproof walls, where people could practise and take lessons. The community centre has asked local residents to complete a survey.',
    options: [
      'The room should become a pottery studio.',
      'The room should become a music room.',
    ],
  },
  {
    title: 'All-Day Breakfast or Dinner',
    topic: 'Food & Dining',
    prompt: 'A diner in your neighbourhood currently serves breakfast only until 11 a.m. and closes at 3 p.m. The owner wants to increase business and is considering two options. The first is to serve breakfast all day long, since it is the most popular part of the menu. The second is to stay open later and add a dinner menu with full meals. The owner has asked customers to complete a survey.',
    options: [
      'The diner should serve breakfast all day.',
      'The diner should add a dinner menu and stay open later.',
    ],
  },
  {
    title: 'Everyday Prices or Sales',
    topic: 'Money & Shopping',
    prompt: 'A supermarket chain in your province is reviewing its pricing strategy. It could offer "everyday low prices", keeping prices steady and low all the time with no special promotions. Alternatively, it could keep regular prices slightly higher but run weekly sales and flyers with large discounts on selected products. The supermarket has asked shoppers to complete a survey.',
    options: [
      'The supermarket should offer everyday low prices.',
      'The supermarket should run weekly sales with big discounts.',
    ],
  },
  {
    title: 'Chatbot or Live Agent',
    topic: 'Technology & Online',
    prompt: 'Your internet service provider is changing its customer support. It plans to replace most phone support with an online chatbot that is available 24 hours a day and can answer common questions instantly. Customers who prefer to speak with a person would still be able to reach a live agent, but only during business hours and often with long waiting times. The company has asked customers to complete a survey.',
    options: [
      'The company should rely mainly on a 24-hour chatbot.',
      'The company should keep live agents as the main form of support.',
    ],
  },
  {
    title: 'Daily Housekeeping or Credit',
    topic: 'Travel & Transport',
    prompt: 'A hotel chain is reviewing its housekeeping policy. Currently, guests\' rooms are cleaned every day. The hotel is considering cleaning rooms only when guests ask, and giving guests who skip daily cleaning a $10 credit per night to spend at the hotel restaurant. The hotel says this would save water and energy, but some guests feel daily cleaning is part of a good hotel stay. The hotel has asked recent guests to complete a survey.',
    options: [
      'The hotel should continue daily housekeeping for every room.',
      'The hotel should offer a credit to guests who skip daily cleaning.',
    ],
  },
  {
    title: 'Mobile Clinic or Weekends',
    topic: 'Health & Wellness',
    prompt: 'The health authority in your region wants to make medical care easier to access. It has funding for one of two plans. The first is a mobile clinic, a van with a nurse and doctor that would visit small towns and rural areas on a regular schedule. The second is to open the main city clinic on Saturdays and Sundays, when many working people are free. The health authority has asked residents to complete a survey.',
    options: [
      'The health authority should launch a mobile clinic.',
      'The health authority should open the main clinic on weekends.',
    ],
  },
  {
    title: 'Video Calls or Visits',
    topic: 'Family & Friends',
    prompt: 'The seniors\' residence where your grandfather lives is reviewing its visiting policy. To reduce the spread of illness during winter, the residence is considering limiting in-person visits to twice a week and offering daily video calls instead, with staff helping residents use tablets. Some families welcome this, while others believe nothing can replace visiting in person. The residence has asked families to complete a survey.',
    options: [
      'The residence should limit visits and offer daily video calls.',
      'The residence should continue to allow in-person visits every day.',
    ],
  },
  {
    title: 'Competitive or Casual League',
    topic: 'Leisure & Culture',
    prompt: 'Your local recreation department is organizing a new adult soccer league for the summer. The organizers could run a competitive league with official referees, standings and a championship at the end of the season. Or they could run a casual league where teams are mixed each week, scores are not recorded, and the focus is on fun and exercise. The recreation department has asked residents to complete a survey.',
    options: [
      'The league should be competitive, with standings and a championship.',
      'The league should be casual, focused on fun and exercise.',
    ],
  },
  {
    title: 'Buffet or Set Menu',
    topic: 'Food & Dining',
    prompt: 'Your company is planning its annual end-of-year dinner at a hotel. The event committee must choose the catering style. A buffet would offer a wide variety of dishes and let guests choose what and how much they eat. A three-course set menu, served at the table, would feel more formal and elegant and would reduce food waste. The committee has asked all employees to complete a survey.',
    options: [
      'The dinner should be a buffet.',
      'The dinner should be a served set menu.',
    ],
  },
  {
    title: 'Weekly Discounts or Points',
    topic: 'Money & Shopping',
    prompt: 'A pharmacy chain is redesigning its customer loyalty program. The first option is to offer members a set of discounts every week on selected products, which they can use immediately. The second option is a points program, where members collect points on every purchase and later exchange them for free products or larger rewards. The pharmacy has asked its customers to complete a survey.',
    options: [
      'The pharmacy should offer weekly discounts to members.',
      'The pharmacy should offer a points program.',
    ],
  },
  {
    title: 'Message Read Receipts',
    topic: 'Technology & Online',
    prompt: 'A messaging app is updating its privacy settings. At the moment, read receipts are turned on for all users, so senders can see when their messages have been read. Some users find this useful, especially for urgent messages. Others say it creates pressure to reply immediately. The company is considering turning read receipts off by default and has asked users to complete a survey.',
    options: [
      'Read receipts should stay on by default.',
      'Read receipts should be turned off by default.',
    ],
  },
  {
    title: 'Heated Shelters or Screens',
    topic: 'Travel & Transport',
    prompt: 'Your city has funding to improve its bus stops before next winter. It can either install heated glass shelters at the busiest stops, protecting passengers from cold and wind, or install digital screens at many more stops, showing real-time bus arrival information so that passengers spend less time waiting outside. The city has asked transit users to complete a survey.',
    options: [
      'The city should install heated shelters at busy bus stops.',
      'The city should install real-time arrival screens at more bus stops.',
    ],
  },
  {
    title: 'Longer or Shorter Appointments',
    topic: 'Health & Wellness',
    prompt: 'Your family doctor\'s clinic is reviewing its appointment schedule. Currently, each appointment lasts 10 minutes, which allows doctors to see many patients a day. The clinic is considering 20-minute appointments, so doctors could discuss several health concerns in detail, but this would mean waiting longer to get an appointment. The clinic has asked patients to complete a survey.',
    options: [
      'The clinic should offer longer appointments.',
      'The clinic should keep shorter appointments so patients can be seen sooner.',
    ],
  },
  {
    title: 'Registry or Honeymoon Fund',
    topic: 'Family & Friends',
    prompt: 'Your cousin is getting married and is deciding how guests should give wedding gifts. One option is a traditional gift registry at a department store, where guests choose household items from a list. The other option is a honeymoon fund, where guests contribute money towards the couple\'s trip. Some older relatives feel a honeymoon fund is impolite. Your cousin has asked family and friends to fill out a quick survey.',
    options: [
      'Your cousin should create a traditional gift registry.',
      'Your cousin should set up a honeymoon fund.',
    ],
  },
  {
    title: 'Permanent or Rotating Exhibits',
    topic: 'Leisure & Culture',
    prompt: "Your city's history museum is planning to renovate its main hall. The museum can either create a large permanent exhibit on the history of the region, which would be carefully designed and stay for many years, or use the hall for rotating exhibits that change every three months, which would give visitors a reason to return often. The museum has asked members and visitors to complete a survey.",
    options: [
      'The main hall should hold a permanent exhibit.',
      'The main hall should hold rotating exhibits.',
    ],
  },
  {
    title: 'Tipping or Service Charge',
    topic: 'Food & Dining',
    prompt: 'A restaurant in your neighbourhood is considering ending tipping. Instead of leaving a tip, customers would pay a fixed 15% service charge that would be added to every bill and shared equally among all staff, including kitchen workers. Supporters say this is fairer, while others believe tips reward good service. The owner has asked customers to complete a survey.',
    options: [
      'The restaurant should keep the tipping system.',
      'The restaurant should add a fixed service charge instead of tipping.',
    ],
  },
  {
    title: 'Membership or Per-Delivery Fee',
    topic: 'Money & Shopping',
    prompt: 'An online grocery store in your city is changing its delivery prices. It plans to offer only one of two options. The first is a monthly membership of $12, which includes unlimited free deliveries. The second is to charge a fee of $5 for each delivery, with no membership required. The company has asked customers to complete a survey.',
    options: [
      'The store should offer a monthly membership with free deliveries.',
      'The store should charge a fee for each delivery.',
    ],
  },
  {
    title: 'Verified Names or Nicknames',
    topic: 'Technology & Online',
    prompt: 'A community discussion website for your city is reviewing its rules for user accounts. Some members want everyone to use their real, verified names, which they believe would reduce rude comments and false information. Others want to keep the option of using nicknames, arguing that people should be able to share opinions without revealing their identity. The website has asked its members to complete a survey.',
    options: [
      'Users should be required to use their real, verified names.',
      'Users should be allowed to post using nicknames.',
    ],
  },
  {
    title: 'Express or Local Route',
    topic: 'Travel & Transport',
    prompt: 'The transit authority in your city is changing one of its busiest bus routes. It could turn the route into an express service that stops only at major stations, which would make trips downtown much faster. Or it could keep the local service that stops every few blocks, which is slower but more convenient for seniors and people living between stations. The transit authority has asked riders to complete a survey.',
    options: [
      'The route should become an express service.',
      'The route should remain a local service.',
    ],
  },
  {
    title: 'Physiotherapy or Counselling',
    topic: 'Health & Wellness',
    prompt: 'Your employer is adding a new health benefit for employees next year, and it can afford to cover only one type of service. The first option is to cover physiotherapy sessions, which help people recover from injuries and back or neck pain. The second option is to cover sessions with a counsellor or psychologist to support mental health. The benefits team has asked all employees to complete a survey.',
    options: [
      'The new benefit should cover physiotherapy.',
      'The new benefit should cover counselling.',
    ],
  },
  {
    title: 'Children at the Reception',
    topic: 'Family & Friends',
    prompt: 'Your friends are planning their wedding and are deciding whether to invite children to the evening reception. Some guests say children bring joy to a family celebration and that parents may not be able to attend without them. Others think an adults-only reception would be calmer and less expensive. The couple has asked their friends and family to complete a short online survey.',
    options: [
      'Children should be invited to the reception.',
      'The reception should be for adults only.',
    ],
  },
  {
    title: 'Photo Walks or Workshops',
    topic: 'Leisure & Culture',
    prompt: "Your local photography club is planning its activities for the coming year. One option is to organize monthly photo walks, where members explore different parts of the city together and take pictures outdoors. The other option is to hold indoor workshops on topics such as camera settings, lighting and photo editing. The club's budget allows for only one. The club has asked members to complete a survey.",
    options: [
      'The club should organize monthly photo walks.',
      'The club should hold indoor workshops.',
    ],
  },
  {
    title: 'Restaurant Menu Size',
    topic: 'Food & Dining',
    prompt: 'A popular restaurant in your area currently offers a very large menu with more than 80 dishes. The new chef wants to reduce it to about 15 dishes, saying this would improve quality and freshness and reduce waste. Some regular customers worry that they would lose their favourite meals and have less choice. The owner has asked customers to complete a survey.',
    options: [
      'The restaurant should reduce its menu to a small number of dishes.',
      'The restaurant should keep its large menu.',
    ],
  },
  {
    title: 'Camping or Hall Reunion',
    topic: 'Family & Friends',
    prompt: 'Your extended family is planning a reunion next summer. One group of relatives suggests a weekend camping trip at a provincial park, with outdoor activities and campfires. Another group prefers renting a community hall in town for one day, which would be more comfortable for older relatives and young children. Your uncle, who is organizing the reunion, has asked everyone to complete a survey.',
    options: [
      'The reunion should be a weekend camping trip.',
      'The reunion should be held in a rented community hall.',
    ],
  },
  {
    title: 'Musical or Original Play',
    topic: 'Leisure & Culture',
    prompt: "Your community theatre group is choosing its main production for next season. Some members want to stage a well-known musical, which would likely sell many tickets and attract a large audience. Others want to perform an original play written by a local writer, which would support local talent and offer something new. The theatre's board has asked members and regular audience members to complete a survey.",
    options: [
      'The theatre should stage a well-known musical.',
      'The theatre should perform an original play by a local writer.',
    ],
  },
  {
    title: 'Family Gift Exchange',
    topic: 'Family & Friends',
    prompt: 'Your large family traditionally buys holiday gifts for every relative, which has become expensive and stressful. Your aunt has suggested a "Secret Santa" gift exchange, where each person buys only one gift for one randomly chosen relative, with a $50 limit. Some relatives like the idea, while others feel it would make the holidays less special. Your aunt has asked everyone to answer a short survey.',
    options: [
      'The family should switch to a Secret Santa gift exchange.',
      'The family should continue buying gifts for everyone.',
    ],
  },
  {
    title: 'Open-Concept or Cubicles',
    topic: 'Work & Career',
    prompt: 'Your company is moving to a new office next year, and management is deciding on the layout. One option is an open-concept office with shared desks and no walls, which encourages teamwork and communication. The other option is to use cubicles, which give each employee a personal space with more privacy and less noise. Management has asked all employees to complete a survey.',
    options: [
      'The new office should have an open-concept layout.',
      'The new office should have individual cubicles.',
    ],
  },
  {
    title: 'Fixed or On-Demand Van',
    topic: 'Health & Wellness',
    prompt: 'Your community offers a free van service that takes seniors and people with disabilities to medical appointments. The service is being reorganized. It could run on a fixed schedule, stopping at the same places at set times every day, or operate on demand, where passengers book a ride at least one day in advance and are picked up at home. The community health office has asked users and their families to complete a survey.',
    options: [
      'The van should run on a fixed schedule.',
      'The van should operate on demand with advance booking.',
    ],
  },
  {
    title: 'Pool Operating Hours',
    topic: 'Community & Services',
    prompt: 'Your city\'s public swimming pool needs to reduce its operating hours to save money. It can either stay open early in the morning, from 6 a.m. to 9 a.m., which suits people who swim before work, or stay open in the evening, from 6 p.m. to 9 p.m., which suits families and students. The pool cannot afford to do both. The recreation department has asked residents to complete a survey.',
    options: [
      'The pool should stay open in the early morning.',
      'The pool should stay open in the evening.',
    ],
  },
  {
    title: 'Food Donation Program',
    topic: 'Community & Services',
    prompt: "Your local food bank wants to collect more donations this year. The first idea is to place donation bins in supermarkets around the city, where shoppers can drop off non-perishable food. The second idea is to organize a door-to-door collection once a month, with volunteers picking up donations from residents' homes. The food bank has asked residents to complete a survey.",
    options: [
      'The food bank should place donation bins in supermarkets.',
      'The food bank should organize a monthly door-to-door collection.',
    ],
  },
  {
    title: 'Free or Deposit Reservations',
    topic: 'Food & Dining',
    prompt: 'A popular restaurant in your city is having problems with customers who reserve a table and then do not show up. The owner is considering asking for a $20 deposit per person when booking, which would be deducted from the final bill. Others suggest keeping reservations free but sending reminder messages the day before. The restaurant has asked its customers to complete a survey.',
    options: [
      'The restaurant should keep reservations free.',
      'The restaurant should require a deposit for reservations.',
    ],
  },
  {
    title: 'Warm or Cool Lighting',
    topic: 'Community & Services',
    prompt: "Your city is replacing all its old street lights with energy-efficient LED lights. It must choose the colour of light. Warm yellow lighting creates a softer, more comfortable atmosphere and causes less glare at night. Cool white lighting is brighter and makes streets feel safer, but some residents find it harsh. The city has asked residents to complete a survey.",
    options: [
      'The city should install warm yellow lighting.',
      'The city should install cool white lighting.',
    ],
  },
  {
    title: 'Kitchen or Multimedia Room',
    topic: 'Community & Services',
    prompt: 'Your neighbourhood community centre is renovating one of its rooms. One proposal is to build a shared kitchen, where residents could take cooking classes and prepare food for community events. The other proposal is to build a multimedia room with computers, recording equipment and video editing software for residents of all ages. The community centre has asked residents to complete a survey.',
    options: [
      'The community centre should build a shared kitchen.',
      'The community centre should build a multimedia room.',
    ],
  },
  {
    title: 'Cafeteria or Meal Points',
    topic: 'Education & Learning',
    prompt: 'The university you attend is reviewing its meal plan for students living in residence. Currently, students pay a fixed price for unlimited meals at the main cafeteria. The university is considering switching to a meal points system, where students load money onto their card and pay only for what they eat at any food outlet on campus. The university has asked students to complete a survey.',
    options: [
      'The university should keep the unlimited cafeteria meal plan.',
      'The university should switch to a meal points system.',
    ],
  },
  {
    title: 'Classroom or Online Language',
    topic: 'Education & Learning',
    prompt: 'A language school in your city is planning its new French courses for adults. It can offer classes in a classroom two evenings a week, where students practise speaking with a teacher and classmates. Or it can offer online classes with video lessons and weekly virtual conversation sessions, which students can join from home. The school has asked current and future students to complete a survey.',
    options: [
      'The school should offer classroom courses.',
      'The school should offer online courses.',
    ],
  },
  {
    title: 'Branches or Digital Banking',
    topic: 'Money & Shopping',
    prompt: 'A bank in your area is planning to close two of its local branches and invest the money saved in improving its mobile app and online services. Supporters say most customers now bank online. However, some customers, especially seniors and small business owners, prefer speaking with staff in person. The bank has asked its customers to complete a survey.',
    options: [
      'The bank should keep its local branches open.',
      'The bank should close branches and invest in digital banking.',
    ],
  },
  {
    title: 'Self-Checkout or Cashiers',
    topic: 'Money & Shopping',
    prompt: 'The supermarket in your neighbourhood is renovating its checkout area. The manager is considering replacing most of the staffed checkout lanes with self-checkout machines, which would reduce waiting times and costs. However, some customers say self-checkouts are frustrating and that they prefer being served by a cashier. The supermarket has asked shoppers to complete a survey.',
    options: [
      'The supermarket should install more self-checkout machines.',
      'The supermarket should keep more cashier-staffed checkouts.',
    ],
  },
  {
    title: 'Traditional or Modern Activities',
    topic: 'Community & Services',
    prompt: "Your town is planning its annual Canada Day celebration. Some members of the organizing committee want to keep traditional activities, such as a parade, a pancake breakfast and fireworks. Others want to introduce modern activities, such as a drone light show, a video game zone and live DJ performances, to attract more young people. The committee has asked residents to complete a survey.",
    options: [
      'The celebration should focus on traditional activities.',
      'The celebration should include modern activities.',
    ],
  },
  {
    title: 'Food or Craft Vendors',
    topic: 'Community & Services',
    prompt: "Your city is organizing a weekend street market this summer. There is limited space, so organizers must decide which type of vendor to prioritize. One option is to give most spaces to food vendors, such as food trucks and bakeries. The other option is to give most spaces to local artists and craftspeople selling handmade goods. The city has asked residents to complete a survey.",
    options: [
      'The market should give most spaces to food vendors.',
      'The market should give most spaces to craft vendors.',
    ],
  },
  {
    title: 'Cash or Points Recycling',
    topic: 'Environment & Nature',
    prompt: 'Your city wants to encourage more residents to recycle bottles and cans. It is considering two reward programs. The first would give residents a small cash refund for every container they return to a recycling depot. The second would give residents points that they could exchange for discounts at local shops and restaurants. The city has asked residents to complete a survey.',
    options: [
      'The city should give cash refunds for recycling.',
      'The city should give points that can be used at local businesses.',
    ],
  },
  {
    title: 'Mall Operating Hours',
    topic: 'Money & Shopping',
    prompt: 'The shopping mall in your area is reviewing its hours. At the moment, it is open from 10 a.m. to 9 p.m. every day. To reduce costs, the management is considering either opening earlier, at 8 a.m., and closing at 6 p.m., or opening later, at noon, and staying open until 10 p.m. The mall has asked shoppers to complete a survey.',
    options: [
      'The mall should open earlier and close at 6 p.m.',
      'The mall should open later and stay open until 10 p.m.',
    ],
  },
  {
    title: 'Daycare or Co-Working Space',
    topic: 'Home & Housing',
    prompt: 'A large new apartment complex is being built in your neighbourhood, and the developer is deciding how to use a shared space on the ground floor. One option is a small daycare centre for residents\' children. The other option is a co-working space with desks, Wi-Fi and meeting rooms for residents who work from home. The developer has asked future residents to complete a survey.',
    options: [
      'The space should be used for a daycare centre.',
      'The space should be used for a co-working space.',
    ],
  },
  {
    title: 'Common Area Access Hours',
    topic: 'Home & Housing',
    prompt: 'The condominium board in your building is reviewing access to the common areas, including the gym, party room and rooftop terrace. Currently, these areas are open 24 hours a day. Some residents have complained about noise late at night and suggest closing them from 11 p.m. to 6 a.m. Others want to keep 24-hour access because they work unusual hours. The board has asked residents to complete a survey.',
    options: [
      'The common areas should close at night.',
      'The common areas should remain open 24 hours a day.',
    ],
  },
  {
    title: 'Pedestrian Zone Conversion',
    topic: 'Travel & Transport',
    prompt: "Your city is considering turning a busy downtown street into a pedestrian-only zone, with benches, trees and outdoor café seating. Supporters say this would attract visitors and make the area safer and more pleasant. Some business owners and drivers worry that it would make deliveries difficult and push traffic onto nearby streets. The city has asked residents to complete a survey.",
    options: [
      'The street should be turned into a pedestrian-only zone.',
      'The street should remain open to cars.',
    ],
  },
  {
    title: 'Digital or Paper Records',
    topic: 'Health & Wellness',
    prompt: "Your local medical clinic is deciding whether to switch completely from paper files to digital health records. Digital records would allow patients to see their test results online and share information quickly with specialists. However, some patients are concerned about privacy and the risk of data breaches. The clinic has asked patients to complete a survey.",
    options: [
      'The clinic should switch to digital health records.',
      'The clinic should continue to use paper records.',
    ],
  },
  {
    title: 'Light Sculpture or Monument',
    topic: 'Leisure & Culture',
    prompt: "Your city has received funding to install a new public artwork in the main square. One proposal is a modern light sculpture that changes colour at night and would become a popular spot for photos. The other proposal is a bronze monument honouring the city's founders and local history. The city arts council has asked residents to complete a survey.",
    options: [
      'The city should install a modern light sculpture.',
      'The city should build a historical monument.',
    ],
  },
  {
    title: 'Coding or Art Workshop',
    topic: 'Community & Services',
    prompt: 'Your local library is planning a free after-school program for children aged 10 to 14. It has funding for one weekly workshop. The first option is a coding workshop, where children would learn to build simple games and websites. The second option is an art workshop, where children would explore painting, drawing and sculpture. The library has asked parents to complete a survey.',
    options: [
      'The library should offer a coding workshop.',
      'The library should offer an art workshop.',
    ],
  },
  {
    title: 'Project or Exam Assessment',
    topic: 'Work & Career',
    prompt: 'Your company requires employees to pass an assessment before they can be promoted. The Human Resources department is reviewing how this assessment is done. One option is a written exam that tests knowledge of company policies and procedures. The other is a practical project, where employees solve a real business problem over two weeks. Human Resources has asked all staff to complete a survey.',
    options: [
      'Promotions should be based on a practical project.',
      'Promotions should be based on a written exam.',
    ],
  },
  {
    title: 'Technology or Safety Training',
    topic: 'Work & Career',
    prompt: 'Your company has a training budget for next year and can focus on only one area. The first option is technology training, teaching employees how to use new software and digital tools. The second option is workplace safety training, including first aid, emergency procedures and injury prevention. Management has asked all employees to complete a survey.',
    options: [
      'The company should focus on technology training.',
      'The company should focus on workplace safety training.',
    ],
  },
  {
    title: 'Drones or Floating Barriers',
    topic: 'Environment & Nature',
    prompt: 'Your city wants to clean up plastic pollution in the river that runs through downtown. It is considering two methods. The first is to use drones that detect and map garbage, helping volunteer teams collect it quickly. The second is to install floating barriers across the river that trap plastic before it reaches the lake. The city has asked residents to complete a survey.',
    options: [
      'The city should use drones to find and collect garbage.',
      'The city should install floating barriers in the river.',
    ],
  },
  {
    title: 'Medical or Unrestricted Genetics',
    topic: 'Health & Wellness',
    prompt: 'The government is reviewing its rules on genetic testing. One proposal would allow genetic tests only for medical reasons, ordered by a doctor to diagnose or prevent disease. The other proposal would allow anyone to buy genetic tests directly, for any reason, such as learning about their ancestry or personal traits. The government has asked citizens to complete a public survey.',
    options: [
      'Genetic testing should be limited to medical purposes.',
      'Genetic testing should be available to anyone without restrictions.',
    ],
  },
  {
    title: 'Full or Limited VR',
    topic: 'Education & Learning',
    prompt: 'The school board in your area is considering using virtual reality (VR) headsets in classrooms. One proposal is to use VR fully across all subjects, allowing students to take virtual field trips and explore science experiments. The other proposal is to use VR only in a few selected lessons, keeping traditional teaching as the main method. The school board has asked parents and teachers to complete a survey.',
    options: [
      'Schools should use VR fully across all subjects.',
      'Schools should use VR only in limited lessons.',
    ],
  },
  {
    title: 'Mars Colonization or Earth',
    topic: 'Environment & Nature',
    prompt: 'A national science organization is deciding how to spend a large research budget. One group of scientists wants to invest in research on colonizing Mars, arguing it would secure humanity\'s future. Another group believes the money should be spent on solving problems on Earth, such as climate change and pollution. The organization has asked the public to complete a survey.',
    options: [
      'The budget should support Mars colonization research.',
      'The budget should be spent on solving problems on Earth.',
    ],
  },
  {
    title: 'Ecosystems or Deep-Sea Tech',
    topic: 'Environment & Nature',
    prompt: "Canada's ocean research council has funding for one major project. The first option is to protect and restore coastal ecosystems, such as wetlands and kelp forests, which support fish and wildlife. The second option is to develop deep-sea technology, such as underwater robots to explore and study the ocean floor. The council has asked the public to complete a survey.",
    options: [
      'The council should fund the protection of coastal ecosystems.',
      'The council should fund deep-sea technology.',
    ],
  },
  {
    title: 'Online or In-Person Cybersecurity',
    topic: 'Technology & Online',
    prompt: 'Your company has had several phishing attacks recently, and all employees must now complete cybersecurity training. The IT department can offer the training as short online modules with quizzes, or as a half-day in-person workshop with an expert who demonstrates real attacks and answers questions. The IT department has asked employees to complete a survey.',
    options: [
      'Cybersecurity training should be offered online.',
      'Cybersecurity training should be offered in person.',
    ],
  },
  {
    title: 'Eco-Resort or Heritage Centre',
    topic: 'Travel & Transport',
    prompt: "Your town wants to attract more tourists and has received funding for one major project. The first option is to build an eco-resort near the lake, with cabins, hiking trails and kayak rentals. The second option is to open a heritage centre in the old train station, showing the town's history and Indigenous culture. The town council has asked residents to complete a survey.",
    options: [
      'The town should build an eco-resort.',
      'The town should open a heritage centre.',
    ],
  },
  {
    title: 'Mars or Deep Space',
    topic: 'Technology & Online',
    prompt: 'A space agency is planning its main mission for the next ten years. One option is to focus on Mars, sending missions to study the planet and prepare for human visits. The other option is to explore deep space, using powerful telescopes and probes to study distant stars and galaxies. The agency has asked the public to complete a survey.',
    options: [
      'The agency should focus on missions to Mars.',
      'The agency should focus on deep-space exploration.',
    ],
  },
  {
    title: 'Solar or Wind Energy',
    topic: 'Environment & Nature',
    prompt: 'Your town has decided to invest in renewable energy to reduce its electricity costs. It can build either a solar farm on unused land near the highway or several wind turbines on the hills outside town. Solar panels are quiet but produce less power in winter, while wind turbines produce more energy but may be noisy and change the view. The town council has asked residents to complete a survey.',
    options: [
      'The town should build a solar farm.',
      'The town should build wind turbines.',
    ],
  },
  {
    title: 'Dance or Golf Class',
    topic: 'Education & Learning',
    prompt: 'Your local adult education centre is adding one new recreational class next term. The first option is a dance class, such as salsa or ballroom, which would be social and energetic. The second option is a beginner golf class, which would teach a sport that people can enjoy for life. The centre has asked community members to complete a survey.',
    options: [
      'The centre should offer a dance class.',
      'The centre should offer a golf class.',
    ],
  },
  {
    title: 'Gardens or Vertical Farms',
    topic: 'Environment & Nature',
    prompt: "Your city wants to increase local food production. It is considering two projects. The first is to create community gardens in parks, where residents can grow their own vegetables. The second is to build an indoor vertical farm, which would produce large amounts of vegetables all year round using modern technology. The city has asked residents to complete a survey.",
    options: [
      'The city should create community gardens.',
      'The city should build a vertical farm.',
    ],
  },
  {
    title: 'Seniors or Children Literacy',
    topic: 'Education & Learning',
    prompt: 'A local charity has received funding for a new literacy program and must choose who to help. One option is a program for seniors, teaching reading and digital skills so they can use computers and smartphones. The other option is a program for children who are behind in reading, offering free tutoring after school. The charity has asked community members to complete a survey.',
    options: [
      'The literacy program should help seniors.',
      'The literacy program should help children.',
    ],
  },
  {
    title: 'Community Centre or Workplace',
    topic: 'Community & Services',
    prompt: 'Your city wants to offer free flu shots this winter to reach more people. It can set up vaccination clinics at community centres, open to all residents in the evenings and on weekends. Or it can send nurses to large workplaces, so employees can get vaccinated during their workday. The city health department has asked residents to complete a survey.',
    options: [
      'Flu shots should be offered at community centres.',
      'Flu shots should be offered at workplaces.',
    ],
  },
  {
    title: 'Clean Energy or Greening',
    topic: 'Environment & Nature',
    prompt: "Your city has received a federal grant to fight climate change and must choose one project. The first option is to invest in clean energy, such as solar panels on public buildings. The second option is to plant thousands of trees and create green spaces across the city, which would absorb carbon and cool streets in summer. The city has asked residents to complete a survey.",
    options: [
      'The city should invest in clean energy.',
      'The city should invest in planting trees and green spaces.',
    ],
  },
  {
    title: 'Cooking Class or Concert',
    topic: 'Work & Career',
    prompt: 'Your company is planning a team-building event for all employees. The first option is a group cooking class, where teams prepare a meal together and then eat it. The second option is an evening at a live concert, with tickets and dinner provided. The event committee has asked all employees to complete a survey.',
    options: [
      'The team event should be a cooking class.',
      'The team event should be an evening at a concert.',
    ],
  },
  {
    title: 'Recycling or Paper Restrictions',
    topic: 'Work & Career',
    prompt: 'Your company wants to reduce its environmental impact at the office. One proposal is to expand the recycling program, with separate bins for paper, plastic and organic waste on every floor. The other proposal is to restrict paper use, allowing printing only when absolutely necessary and moving most documents online. Management has asked all employees to complete a survey.',
    options: [
      'The company should expand its recycling program.',
      'The company should restrict paper use.',
    ],
  },
  {
    title: 'Workplace Music or Silence',
    topic: 'Work & Career',
    prompt: 'The office where you work is reviewing its noise policy. Some employees want soft background music played throughout the office, saying it improves their mood and productivity. Others prefer a quiet environment, saying music distracts them and makes it harder to concentrate or take phone calls. The office manager has asked all staff to complete a survey.',
    options: [
      'The office should play background music.',
      'The office should remain quiet.',
    ],
  },
];
