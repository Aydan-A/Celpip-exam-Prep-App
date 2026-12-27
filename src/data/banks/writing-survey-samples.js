// Model answers for the survey bank (ws-005 onward), keyed by item id:
// `choice` = the option the answer argues for (0 = A, 1 = B), `text` = a
// 150–200-word response written by Claude to the CLB 10–12 standard. These are
// not official CELPIP answers. writing.js merges them into the bank.
export const SURVEY_SAMPLES = {
  // ---------- Work & Career ----------
  'ws-005': {
    choice: 1,
    text: `In my opinion, the company should remain in its current city (Option B) rather than relocating to a larger one.

First and foremost, a lower cost of living translates directly into a more stable workforce. Our employees can afford homes within a short commute, and the company itself pays considerably less for rent and wages than it would in a major centre. Those savings could be reinvested in product development, which is ultimately what drives business growth.

Equally important is the loyalty the company has earned locally. High employee satisfaction is notoriously difficult to rebuild once lost, and a move would almost certainly prompt experienced staff with families and deep roots here to resign. Our long-standing ties with suppliers and community partners would likewise be sacrificed.

Admittedly, a larger city offers a bigger talent pool and superior infrastructure. Nevertheless, remote hiring now allows us to recruit specialists from anywhere, and video conferencing has made physical proximity to clients far less critical than it once was.

For these reasons, staying put is, in my view, the wiser and more sustainable strategy.`,
  },
  'ws-006': {
    choice: 1,
    text: `Of the two approaches, I would strongly recommend in-person workshops led by expert trainers (Option B).

The decisive advantage of workshops is hands-on practice with immediate feedback. When employees attempt a new task in front of an experienced trainer, mistakes are corrected on the spot, before they harden into bad habits. Online modules, by contrast, tend to be completed passively, with many staff clicking through slides simply to obtain a certificate.

Furthermore, face-to-face sessions encourage colleagues to learn from one another. Participants from different departments share practical solutions, ask follow-up questions and build working relationships that extend well beyond the training room. Such informal knowledge exchange can hardly be replicated through a screen.

I recognize that online courses are more flexible and less disruptive to daily schedules. However, if the goal is genuinely to enhance skills and productivity, the quality of learning should take precedence over convenience. A well-planned two-day workshop would yield far greater returns than weeks of half-watched videos.

Therefore, I firmly believe that in-person workshops represent the more worthwhile investment.`,
  },
  'ws-008': {
    choice: 1,
    text: `I would urge the design team to maintain a traditional layout with individual offices and cubicles (Option B).

My principal concern with open-plan offices is the constant stream of distractions. Phone calls, impromptu conversations and people walking past make sustained concentration almost impossible, so tasks that require careful analysis take considerably longer. Research has repeatedly suggested that employees in open spaces actually communicate less face to face, often retreating behind headphones to shut out the noise.

Moreover, privacy matters for many everyday tasks. Staff in human resources, finance or management regularly handle confidential information and sensitive conversations, which simply cannot be conducted at a shared desk without making everyone uncomfortable.

That is not to say that collaboration is unimportant. Rather than tearing down every wall, however, the company could create a few well-equipped meeting rooms and a shared lounge where teams can brainstorm whenever they need to. This would give employees the best of both worlds.

In short, a traditional layout supplemented by shared spaces would boost productivity far more effectively than a fully open office.`,
  },
  'ws-009': {
    choice: 1,
    text: `If the company can offer only one new benefit, I would choose extra paid vacation days (Option B).

To begin with, additional time off would appeal to virtually every employee. A gym membership benefits only those who already enjoy exercising, whereas everyone, from young parents to staff caring for elderly relatives, values the chance to rest and attend to personal matters. A benefit that serves the whole workforce is far more likely to improve overall satisfaction.

Beyond that, adequate rest is essential for sustained performance. Employees who regularly recharge return to work more focused, more creative and less prone to burnout, which in turn reduces costly sick leave and turnover. Retention, after all, is precisely what this initiative is meant to improve.

Admittedly, free gym access could encourage healthier lifestyles. Yet many employees would never use it, either because they lack the time or because they prefer to exercise outdoors. In that case, the company would be paying for a benefit that sits largely unused.

Consequently, I am convinced that extra vacation days would deliver the greatest value for staff and the company alike.`,
  },
  'ws-014': {
    choice: 0,
    text: `Of the two proposals, I am firmly in favour of allowing employees to work from home two days a week (Option A).

The most obvious benefit is the time and money saved on commuting. For many of my colleagues, travelling to the office takes well over an hour each way; eliminating that journey twice a week would free up valuable hours for family, exercise or simply rest, without reducing the amount of work accomplished.

Furthermore, a hybrid arrangement preserves a healthy daily routine. A four-day week, by contrast, would mean ten-hour shifts, which are exhausting and leave little energy in the evenings. Parents in particular would struggle to collect children from school or daycare on such long days, which would undermine the very balance this initiative is meant to create.

Some might argue that a three-day weekend offers a more meaningful break. Even so, I believe steady, manageable workloads spread across five days are more sustainable in the long run than compressing everything into four gruelling ones.

For these reasons, working from home twice a week is clearly the more practical option.`,
  },
  'ws-019': {
    choice: 1,
    text: `I strongly support adopting a business casual dress code (Option B).

The most compelling argument is employee comfort and morale. Requiring suits and ties every day, regardless of whether staff ever meet clients, imposes an unnecessary burden, especially during hot summer months. People who feel comfortable in what they wear tend to be more relaxed, more confident and, in my experience, more productive.

In addition, a formal dress code can be surprisingly costly. Building a wardrobe of suits that meets the standard is expensive, particularly for junior employees on modest salaries. A business casual policy removes this hidden expense and makes the company more attractive to younger candidates, who increasingly expect a modern workplace culture.

Admittedly, there are occasions when formal attire is appropriate, such as client presentations or important negotiations. However, the policy could simply require formal wear on those specific days, while leaving everyday clothing to employees' good judgment.

In conclusion, a business casual code strikes the right balance between professionalism and practicality, and I hope management will adopt it.`,
  },
  'ws-022': {
    choice: 1,
    text: `For our social event, I would much rather the committee organized an outdoor picnic (Option B).

First of all, a picnic is far more inclusive. Since it is family-friendly, employees could bring their partners and children, which would allow colleagues to get to know one another as people rather than just job titles. A formal dinner, by contrast, often leaves parents scrambling for babysitters and may discourage some staff from attending at all.

Equally significant is the relaxed atmosphere. Team games and casual activities naturally encourage people from different departments to mingle, laugh together and break down the hierarchy that exists in the office. At a formal dinner, guests usually remain seated beside the colleagues they already know, listening to lengthy speeches, which hardly strengthens team cohesion.

I acknowledge that an elegant evening with awards can make employees feel appreciated. Nevertheless, recognition could just as easily be given during a short ceremony at the picnic itself, and at a fraction of the cost.

All things considered, an outdoor picnic would do far more to boost morale and bring our team together.`,
  },
  'ws-027': {
    choice: 0,
    text: `In my view, the company should seize the opportunity to enter the rapidly growing Asian market (Option A).

The primary reason is the sheer scale of demand. When customers are already eager for our products, the company can grow its revenue far more quickly than it ever could in a saturated market. Waiting would only allow competitors to secure the loyal customer base that we could otherwise capture ourselves.

Admittedly, competition in Asia is intense. However, competition itself is a sign that the market is profitable, and a company that adapts its products to local preferences and builds strong regional partnerships can carve out a meaningful share. Many mid-sized firms have done exactly that over the past decade.

The European option certainly appears safer. Yet slow growth carries a risk of its own: if the company merely holds steady while the global economy shifts towards Asia, it may find itself left behind within a few years.

Therefore, although the Asian market demands greater effort and careful planning, I am convinced that its long-term rewards far outweigh the risks.`,
  },
  'ws-032': {
    choice: 0,
    text: `Between the two incentive programs, I would recommend performance-based bonuses (Option A).

The greatest strength of bonuses is the clear and immediate link between effort and reward. When employees know exactly which targets they must reach and what they will earn for exceeding them, motivation rises noticeably. Stock options, on the other hand, depend on the company's share price, which is influenced by market conditions that individual employees cannot control.

Moreover, cash bonuses are valued by everyone. A young employee saving for a home or supporting a family will appreciate money in hand far more than shares that may not be sold for several years. Profit sharing can also feel abstract, since a single person's contribution to overall profit is difficult to see.

That said, stock options do encourage long-term loyalty, which is undoubtedly important. The company could address this by offering a modest share plan to senior staff, while keeping bonuses as the main incentive for everyone else.

To sum up, performance-based bonuses would motivate employees more directly and reward high performance more fairly.`,
  },
  'ws-037': {
    choice: 0,
    text: `I would prefer the monthly recognition program (Option A) to an annual awards ceremony.

The main reason is frequency. Recognition is most meaningful when it comes soon after the achievement, while the effort is still fresh in everyone's mind. Under an annual system, an employee who stays late to complete a crucial project in February might have to wait ten months for any acknowledgment, by which point the moment has long passed.

Furthermore, a monthly program allows far more people to be recognized. Over a year, twelve rounds of awards could celebrate dozens of employees across different departments, including those whose contributions are steady rather than spectacular. An annual ceremony, by contrast, tends to reward the same few high-profile individuals, which can leave the rest of the workforce feeling overlooked.

Admittedly, a grand ceremony with significant prizes creates excitement and prestige. Even so, smaller and more frequent rewards keep motivation high throughout the year rather than for a single evening.

For these reasons, I believe a monthly program would do far more to make employees feel genuinely valued.`,
  },
  'ws-040': {
    choice: 0,
    text: `Although both layouts have merit, I would favour a modern, open-concept office (Option A).

To start with, natural light and flexible seating would significantly improve working conditions. Many of us currently spend the entire day in windowless rooms, which is draining and demotivating. Bright, airy spaces have been linked to better mood and higher energy levels, and employees would be free to choose the setting that suits each task.

In addition, collaborative spaces would make teamwork far easier. As the company grows, departments will need to coordinate more closely, and quick face-to-face conversations are much more efficient than lengthy email chains or formally booked meetings. An open design would also help new employees feel part of the team from their very first day.

I appreciate that some colleagues worry about noise and distraction. This concern could be addressed, though, by including a few soundproof booths and quiet zones within the open plan, so that focused work remains possible whenever it is needed.

Overall, I am convinced that a well-designed open-concept office would create a more pleasant and productive workplace.`,
  },
  'ws-041': {
    choice: 1,
    text: `In my opinion, the company would be better served by moving its headquarters to a smaller city (Option B).

Above all, lower operating costs would strengthen the company's financial position. Office rents and salaries in major metropolitan areas are dramatically higher, and those expenses would consume funds that could otherwise be invested in technology, research or employee development. Operational efficiency, after all, is one of the stated goals of the move.

Moreover, a higher quality of life is itself a powerful tool for attracting talent. Many skilled professionals are now leaving large cities because of long commutes and unaffordable housing. A smaller city where employees can buy a home and reach the office in fifteen minutes would therefore appeal to exactly the kind of experienced staff the company hopes to recruit.

Admittedly, a large city offers more business opportunities and better infrastructure. However, with modern transportation and digital communication, the company can still serve clients nationwide without paying a premium to be located downtown.

For these reasons, I firmly believe the smaller city represents the smarter long-term choice.`,
  },
  'ws-047': {
    choice: 1,
    text: `I believe the company should focus first on diversity training for existing employees (Option B).

My main reasoning is that inclusion must come before recruitment. Hiring people from a wider range of backgrounds is valuable, but if they join a workplace where colleagues are unaware of their own biases, many will feel isolated and leave within a year. Training helps to create the welcoming culture that allows diverse employees to thrive and, crucially, to stay.

Furthermore, training benefits every member of staff immediately. It teaches people to communicate respectfully, to recognize unconscious bias in decisions and to value perspectives that differ from their own. These skills improve teamwork and customer service across the entire organization, not just within the hiring process.

Admittedly, recruitment efforts produce visible results more quickly. Nonetheless, numbers alone do not make a workplace inclusive. Once a supportive culture is firmly in place, the company will find it much easier to attract and retain talented candidates from all backgrounds.

In short, investing in training first would lay the foundation for a genuinely inclusive workplace.`,
  },
  'ws-068': {
    choice: 1,
    text: `Of the two strategies, I would encourage the company to prioritize hiring and training recent graduates (Option B).

Firstly, graduates bring fresh ideas and up-to-date knowledge. Having recently studied the latest tools and research in their fields, they are often more comfortable with new technology than many experienced professionals and more willing to question outdated practices. That energy can be invaluable for a company that wants to stay competitive.

Secondly, developing young talent builds long-term loyalty. Employees who receive training and see a clear path to promotion are far more likely to remain with the company for many years. In contrast, experienced hires frequently command high salaries and may leave as soon as a competitor offers a better package.

I accept that experienced professionals can contribute immediately, without the need for extensive training. However, the company already has senior staff who could mentor new graduates, so expertise would be passed on rather than lost.

Taking everything into account, investing in recent graduates is the more sustainable way to build a strong and committed workforce.`,
  },
  'ws-071': {
    choice: 0,
    text: `For new employees, I would strongly recommend an in-depth onboarding process with a mentor program (Option A).

The first few weeks in a new job are critical, and personal guidance makes an enormous difference. A mentor can answer the countless practical questions that new hires face, from how internal systems work to whom they should approach for help. Online modules cannot respond to such questions, so new employees are often left feeling confused and isolated.

Beyond the practical side, a mentor helps newcomers integrate into the company culture. They introduce them to colleagues, explain unwritten rules and provide encouragement during a stressful period. Studies on employee retention consistently show that people who feel supported early on are far less likely to resign in their first year.

Admittedly, online training is flexible and inexpensive. However, the cost of losing a new employee and recruiting a replacement is far greater than the time a mentor invests. The company could even combine the two, using online modules for basic policies while mentors focus on hands-on learning.

Overall, a mentor-based onboarding process would prepare new hires far more effectively.`,
  },
  'ws-076': {
    choice: 1,
    text: `I would vote for a creative workshop (Option B) rather than an outdoor adventure course.

My primary reason is inclusiveness. Rock climbing and zip-lining may sound exciting, yet they could exclude colleagues who have physical limitations, a fear of heights or simply no interest in strenuous activity. A team-building event should bring everyone together, not leave some people watching from the sidelines while others compete.

What is more, a workshop such as cooking or painting encourages genuine conversation. Working side by side on a relaxed, creative task gives colleagues the chance to talk, share ideas and discover common interests, which is precisely what improves relationships at work. Physical challenges, by contrast, often become loud and competitive, leaving little room for meaningful interaction.

I recognize that adventure activities can build trust and promote fitness. Nevertheless, these benefits mainly reach those who are already confident and athletic, whereas a creative workshop allows every participant to contribute.

For these reasons, I am convinced that a creative workshop would do more to strengthen our team and lift morale.`,
  },
  'ws-079': {
    choice: 1,
    text: `In my view, the company should focus on expanding its product lines in existing markets (Option B).

The most persuasive argument is that this strategy builds on proven strengths. In our current markets, the company already understands customer preferences, has reliable distribution networks and enjoys a respected brand. Launching new products to customers who already trust us is far less risky than establishing a presence in countries where we have no reputation whatsoever.

Secondly, international expansion involves considerable hidden costs. Legal requirements, cultural differences, currency fluctuations and the need for local staff can quickly turn a promising venture into a financial drain. Numerous companies have stretched themselves too thin abroad and been forced to withdraw at great expense.

Admittedly, entering new markets would diversify revenue and reduce dependence on a single region. Even so, diversification can also be achieved through new product lines, which spread risk across different customer needs without the uncertainty of an unfamiliar environment.

Consequently, I believe that strengthening our position at home is the wiser path to sustainable growth.`,
  },
  'ws-100': {
    choice: 1,
    text: `I would recommend offering the training online so that staff can complete it at their own pace (Option B).

First and foremost, an online course would avoid significant disruption. Sending employees to head office for two full days would mean travel time, hotel costs and, for some, arrangements for childcare. Meanwhile, their regular work would pile up. Recorded lessons spread over two weeks would allow everyone to learn without neglecting their responsibilities.

In addition, self-paced learning suits a technical subject like a customer management system. Employees could pause a lesson, practise each feature in the system itself and replay difficult sections as many times as necessary. In a classroom, by contrast, the trainer must move at one speed, so slower learners fall behind while faster ones lose interest.

Admittedly, an in-person trainer can answer questions on the spot. This advantage could easily be replicated, however, by holding a weekly online question-and-answer session or setting up a dedicated help channel.

For these reasons, I believe online training is the more practical and effective option for our staff.`,
  },
  'ws-152': {
    choice: 1,
    text: `For our new office, I would strongly prefer individual cubicles (Option B).

My main reason is concentration. In an open-concept office, every phone call, conversation and passing colleague becomes a potential distraction. A great deal of my own work involves detailed reports that require careful focus, and I find it extremely difficult to produce accurate work amid constant noise. Cubicles reduce these interruptions considerably, enabling employees to work more efficiently.

Furthermore, having a personal space matters to many people. Shared desks mean packing up belongings every evening and searching for a free spot every morning, which is both time-consuming and unsettling. A cubicle allows employees to keep their materials organized and to create a workspace in which they feel comfortable.

Admittedly, open offices are designed to encourage teamwork. Nonetheless, collaboration does not require removing every wall. The new office could include meeting rooms and a common area where teams can gather whenever they need to exchange ideas.

In conclusion, cubicles combined with shared meeting spaces would offer the best environment for both focus and teamwork.`,
  },
  'ws-173': {
    choice: 0,
    text: `In my opinion, promotions should be based on a practical project (Option A) rather than a written exam.

The fundamental advantage of a project is that it measures what truly matters: the ability to do the job. Memorizing company policies for an exam does not prove that someone can lead a team, analyze a problem or deliver results under a deadline. A two-week project, by contrast, reveals precisely these skills, since employees must apply their knowledge to a real business challenge.

Moreover, a project is fairer to a wider range of people. Some excellent employees perform poorly under exam pressure despite being highly capable in their daily work. Giving them two weeks to plan, research and present a solution allows their genuine strengths to emerge.

Admittedly, a written exam is quicker to grade and more consistent. However, Human Resources could ensure fairness by using a clear scoring rubric and having several managers evaluate each project.

For these reasons, I firmly believe that a practical project is the most accurate way to identify employees who are ready for promotion.`,
  },
  'ws-174': {
    choice: 0,
    text: `If the budget can cover only one area, I believe the company should focus on technology training (Option A).

The most compelling reason is that technology now underpins almost every task we perform. New software is introduced constantly, yet many employees use only a fraction of its features because they have never been properly shown how. Targeted training would enable staff to automate repetitive work, reduce errors and complete tasks considerably faster, which would benefit every department.

Furthermore, digital skills are essential for the company's competitiveness. Competitors that embrace new tools can serve customers more quickly and at a lower cost. If our employees fall behind, the company will gradually lose business, regardless of how safe the workplace may be.

I do not wish to dismiss safety, which is undeniably important. However, our office already follows basic safety regulations, and essential first-aid certification could be provided to a few designated employees at a modest cost, rather than taking up the entire training budget.

In short, technology training would deliver the broadest and most lasting benefit to both staff and the company.`,
  },
  'ws-189': {
    choice: 0,
    text: `For our team-building event, I would definitely choose a cooking class (Option A).

The key advantage of a cooking class is that it requires genuine teamwork. Each group must divide tasks, communicate clearly and coordinate their timing to produce a complete meal, which mirrors the way we need to collaborate at work. People who rarely interact in the office would have to depend on one another, and that shared effort tends to create lasting connections.

In addition, the class offers ample opportunity for conversation. Chopping vegetables and then sitting down to enjoy the meal together creates a relaxed atmosphere in which colleagues can talk freely. At a concert, on the other hand, the music is usually too loud for meaningful conversation, so employees would simply sit side by side watching the stage.

Admittedly, a concert might be more glamorous and entertaining. Yet the purpose of this event is to build relationships, not merely to enjoy a night out.

For these reasons, I am convinced that a cooking class would make our team-building event far more effective and memorable.`,
  },
  'ws-190': {
    choice: 1,
    text: `In my view, restricting paper use (Option B) would reduce our office's environmental impact more effectively than expanding recycling.

To begin with, reducing waste at its source is always better than dealing with it afterwards. Recycling still requires energy, water and transportation, and a considerable amount of material placed in recycling bins ends up in landfill because it is contaminated. If we simply stop printing documents that nobody needs, that waste is never created in the first place.

Moreover, moving documents online offers advantages beyond the environment. Digital files are easier to search, share and store securely, and they eliminate the cost of paper, ink and printer maintenance. Most of us already read emails and reports on screen, so the transition would require little more than a change in habit.

Some colleagues may argue that certain tasks, such as signing contracts, still require paper. The policy, however, allows printing whenever it is genuinely necessary, so essential work would not be affected.

Overall, cutting paper use is the more meaningful and lasting way for our company to protect the environment.`,
  },
  'ws-191': {
    choice: 1,
    text: `I would strongly prefer that the office remain quiet (Option B).

The most important consideration is that a quiet environment works for everyone, whereas background music suits only some. Tastes in music vary enormously, so whatever is played, a significant number of colleagues will find it irritating. Those who enjoy music while they work can already listen through their own headphones, without imposing it on others.

Furthermore, many tasks in our office require deep concentration or clear communication. Writing reports, analyzing figures and speaking with clients on the phone all become noticeably harder with music in the background. Callers may even perceive the office as unprofessional if they hear music during a conversation.

I appreciate that music can lift people's mood, and I understand why some colleagues have requested it. Perhaps a compromise would be to play music in the break room, where staff could relax and enjoy it during their breaks without disturbing anyone at their desks.

To conclude, keeping the main office quiet would protect concentration and professionalism, while still allowing individuals to enjoy music in their own way.`,
  },

  // ---------- Home & Housing ----------
  'ws-085': {
    choice: 0,
    text: `I strongly believe the university should guarantee on-campus housing for all first-year students (Option A).

The transition from high school to university is one of the most challenging periods in a young person's life. Many first-year students are living away from home for the first time while also adjusting to a far more demanding academic workload. Living on campus removes the added stress of signing leases, commuting and dealing with landlords, allowing them to concentrate on their studies.

Equally important is the sense of community that residence life creates. Students who live together form study groups, attend campus events and build friendships that often last a lifetime. Those who live off campus, by contrast, frequently feel disconnected and are statistically more likely to struggle academically or drop out in their first year.

Admittedly, off-campus support would offer greater flexibility and choice. However, this flexibility is far more valuable to upper-year students, who are already familiar with the city and university life.

Therefore, guaranteeing residence for first-year students is, in my view, the most effective way to improve campus life.`,
  },
  'ws-090': {
    choice: 0,
    text: `I would support requiring drivers to leave all food deliveries at the front lobby desk (Option A).

My chief concern is security. At present, any driver who claims to be making a delivery can enter the building and walk freely through every hallway. With dozens of different drivers arriving each evening, it is impossible for residents or staff to know who is genuinely delivering food. Keeping deliveries at the lobby desk would considerably reduce the risk of strangers gaining access to our floors.

In addition, this policy would cut down on noise. Late-night knocking, ringing doorbells and drivers searching for the right apartment disturb residents who are trying to rest, particularly families with young children and those who work early shifts.

I fully understand that door-to-door delivery is more convenient, especially for elderly tenants. Nevertheless, the building could offer a simple solution: residents with limited mobility could register with the front desk, and staff could bring their orders upstairs when necessary.

All things considered, lobby delivery strikes the best balance between safety, peace and quiet, and accessibility for everyone.`,
  },
  'ws-098': {
    choice: 1,
    text: `In my view, the hallways should be covered with vinyl flooring (Option B).

The most compelling argument for vinyl is hygiene. Hallways in a busy apartment building see constant traffic: residents return with wet and muddy boots in winter, children spill drinks, and pets occasionally have accidents. Carpet absorbs all of this, quickly becoming stained and harbouring dust and allergens, which is a genuine concern for residents with asthma or allergies. Vinyl, on the other hand, can simply be mopped clean.

Furthermore, vinyl would prove far more economical over time. Carpet requires regular professional shampooing and typically needs replacing every few years, costs that are ultimately passed on to tenants through higher rents. Durable vinyl flooring could last well over a decade with minimal maintenance.

Admittedly, carpet would reduce noise and feel warmer. However, these drawbacks could largely be addressed by installing vinyl with a sound-absorbing underlayer and placing a few washable mats near the elevators.

For these reasons, I believe vinyl is the more practical, hygienic and cost-effective choice for our building.`,
  },
  'ws-108': {
    choice: 1,
    text: `I would vote for converting the unused area into a secure bike storage room (Option B).

To begin with, this option would serve many more residents. Six parking spaces would benefit, at most, six households, and mainly those who already own a second car. A well-designed bike room, on the other hand, could hold dozens of bicycles, meeting the needs of the growing number of owners who cycle to work.

Secondly, secure storage is a pressing need. At present, many residents keep bikes on their balconies or in their units, carrying them through hallways and elevators and leaving marks on walls. Others lock them outside, where bicycle theft is all too common. A locked room with racks and a repair station would solve these problems in one stroke.

Admittedly, rented parking spaces would generate some income for the building. However, a modern bike facility would make our condominium more appealing to future buyers, which could increase property values for every owner.

In short, a bike storage room is the more inclusive and forward-looking use of this space.`,
  },
  'ws-167': {
    choice: 0,
    text: `As a future resident, I would much prefer that the shared space be used for a daycare centre (Option A).

The most persuasive reason is the severe shortage of childcare in our area. Families commonly spend months, or even years, on waiting lists, and many parents are forced to reduce their working hours as a result. An on-site daycare would be an enormous relief for young families, sparing them long drives at the start and end of every working day.

Furthermore, a daycare would make the complex especially attractive to families, which would help create a lively, stable community. Parents tend to stay in one place for many years when their children's care is conveniently located, and that stability benefits all residents.

Admittedly, a co-working space would be useful for people who work from home. Even so, remote workers already have alternatives: they can work from their own apartments, local cafés or public libraries. Parents, by contrast, cannot simply find another daycare when none are available.

For these reasons, I firmly believe a daycare centre would provide the greatest benefit to our new community.`,
  },
  'ws-168': {
    choice: 0,
    text: `I would support closing the common areas between 11 p.m. and 6 a.m. (Option A).

The most important consideration is that everyone in the building has the right to a peaceful night's sleep. The gym, party room and rooftop terrace are all shared spaces, and late-night use often means clanging weights, music and loud conversation that carry into nearby units. Residents living close to these areas should not have to endure such disturbances in their own homes.

Furthermore, night-time closure would improve safety and reduce maintenance costs. When common areas are open around the clock, they are difficult to supervise, and damage or misuse can go unnoticed until morning. Closing them overnight would also save on lighting and cleaning.

I sympathize with residents who work unusual hours. Perhaps the board could keep the gym available at night on a key-card basis for those who genuinely need it, while closing the party room and terrace, which are the main sources of noise.

Overall, overnight closure is a reasonable compromise that respects the comfort of the majority while still accommodating others.`,
  },

  // ---------- Family & Friends ----------
  'ws-088': {
    choice: 1,
    text: `I would encourage the school to offer volunteer opportunities for parents (Option B).

The key benefit of volunteering is that parents experience school life first-hand. By helping in classrooms or assisting at events, they see how lessons are taught, how their children interact with classmates and which challenges teachers face. This practical understanding is far more valuable than information delivered in a formal meeting.

Moreover, active involvement builds genuine relationships. When parents work alongside teachers, they come to trust and respect one another, and communication becomes far more natural. Children also benefit greatly from seeing their parents participate; it shows them that their education truly matters to the whole family.

I recognize that meetings and workshops can provide useful strategies for supporting learning at home. Yet such sessions are often poorly attended, as many parents find formal presentations tiring after a long day at work. Volunteering, by contrast, can be arranged flexibly, from a single afternoon at a sports day to a weekly reading session.

For these reasons, I am convinced that volunteer opportunities would strengthen the bond between families and the school more effectively.`,
  },
  'ws-099': {
    choice: 1,
    text: `I believe we should plan Grandmother's 80th birthday together with her (Option B).

My foremost concern is her well-being. At eighty, a sudden crowd of people shouting "Surprise!" could be genuinely overwhelming, and even frightening, for someone who might have a heart condition or simply dislike being caught off guard. A celebration should bring her joy, not anxiety.

Just as importantly, involving her would allow the party to reflect her own wishes. She could choose the guests she most wants to see, including old friends whom we might not even think to invite, as well as her favourite dishes and a venue where she feels comfortable. Planning together would also give her weeks of happy anticipation, which is part of the pleasure of any celebration.

Admittedly, a surprise party can create an unforgettable moment. However, we could still include smaller surprises on the day itself, such as a video of family messages or a relative travelling from abroad, without risking the stress of a full surprise.

In short, planning the party with her is the most thoughtful way to honour this milestone.`,
  },
  'ws-109': {
    choice: 0,
    text: `For our parents' 40th anniversary, I would choose the week-long trip (Option A).

The main reason is that this trip would fulfil a long-held dream. Our parents have spoken for years about visiting this destination, yet they have always put our needs and other expenses first. After four decades of sacrifice, they deserve to enjoy something purely for themselves, and there could hardly be a more meaningful way to show our gratitude.

In addition, the trip would create new memories rather than simply recording old ones. Spending a week exploring a new place together, free from daily responsibilities, would allow them to celebrate their marriage in the present. These experiences would become cherished stories that they could share with the whole family for years to come.

I admit that a photo album and video would be a beautiful keepsake. However, it is the kind of gift we could prepare at any time, and perhaps we could even present a smaller version of it at an anniversary dinner after they return.

For these reasons, I am convinced that the trip would be the most memorable and appreciated gift.`,
  },
  'ws-117': {
    choice: 1,
    text: `In my opinion, the family should record video interviews with our oldest relatives (Option B).

The most compelling reason is that these stories are irreplaceable. Our grandparents and great-aunts remember how the family arrived in this country, the hardships they overcame and traditions that many of us have never heard about. Once they are gone, this history will be lost for ever, whereas photographs can be taken at any future gathering.

Furthermore, video interviews would create a far richer keepsake. Hearing a grandmother's voice and seeing her expressions as she describes her wedding day would mean far more to future generations than a posed group portrait. The recordings could be shared with relatives who were unable to attend and even shown at future reunions.

Admittedly, professional portraits are lovely to frame and display. Even so, nearly everyone now carries a phone with an excellent camera, so plenty of good photographs will be taken on the day regardless.

Since our budget allows for only one option, I firmly believe it should be spent on preserving our family's history before it is too late.`,
  },
  'ws-125': {
    choice: 0,
    text: `I am fully in favour of my mother's suggestion that phones should not be allowed at the table during Sunday dinners (Option A).

The whole purpose of our weekly dinner is to spend time together. During the rest of the week, we are busy with work, school and other commitments, so these meals are often our only real opportunity to talk. When family members constantly glance at their screens, conversations are interrupted and those who are speaking feel ignored.

Moreover, a phone-free dinner would set a positive example for the younger members of the family. Children learn far more from what adults do than from what they say, and seeing their parents put their devices away would teach them to give others their full attention.

I appreciate that some relatives must remain reachable for work or emergencies. However, phones could be kept in the next room with the ringer on, so that any urgent call could still be answered. Very few matters cannot wait for an hour.

For these reasons, a phone-free table is a small sacrifice that would make our family dinners far more meaningful.`,
  },
  'ws-132': {
    choice: 1,
    text: `I believe the residence should continue to allow in-person visits every day (Option B).

For many residents, family visits are the highlight of each day and a crucial source of emotional support. Loneliness among seniors is widely recognized as a serious health risk, linked to depression and faster cognitive decline. Limiting visits to twice a week could leave people like my grandfather feeling isolated and forgotten, which may do more harm than a seasonal illness.

Furthermore, video calls cannot replace physical presence. Many elderly residents have difficulty hearing or seeing a small screen, and some find technology confusing or even upsetting. A tablet simply cannot offer a hug, a shared meal or a walk in the garden.

I fully understand the residence's concern about illness during the winter. Nevertheless, there are effective ways to reduce the risk without restricting visits, such as asking visitors to wear masks, sanitize their hands and stay home if they feel unwell.

In conclusion, protecting residents' health means caring for their emotional well-being too, so daily visits should continue with sensible precautions.`,
  },
  'ws-139': {
    choice: 1,
    text: `In my view, my cousin should set up a honeymoon fund (Option B).

The most practical reason is that many couples today already have most of the household items they need. My cousin and their partner have been living together for some time, so a registry would likely result in duplicate appliances or items that end up stored in a cupboard. A honeymoon fund, by contrast, allows guests to contribute towards something the couple genuinely wants.

Furthermore, a honeymoon creates memories that last a lifetime. Instead of a toaster or a set of towels, guests would be helping the couple enjoy a once-in-a-lifetime trip at the start of their married life. Many couples even send guests a photo or a note from the experience they helped to fund, which makes the gift feel personal.

I understand that some older relatives may find a cash fund impolite. To respect their feelings, my cousin could create a small registry as well, so that those who prefer a traditional gift still have that option.

Overall, a honeymoon fund is the more meaningful and practical choice for a modern couple.`,
  },
  'ws-146': {
    choice: 0,
    text: `I would encourage my friends to invite children to their wedding reception (Option A).

First and foremost, a wedding is a family celebration. Children add warmth and joy to the occasion, whether they are dancing with their grandparents or watching the cake being cut. Many of the guests will be relatives, and excluding their children could feel as if part of the family has been left out of an important day.

Equally importantly, an adults-only reception might prevent some guests from attending at all. Finding a babysitter for an entire evening can be difficult and expensive, especially for families travelling from out of town. My friends would not want close friends or cousins to miss their wedding simply because of childcare.

Admittedly, an adults-only event would be calmer and somewhat less costly. However, the couple could keep things under control by setting up a children's corner with games and a supervisor, and many venues offer cheaper meals for younger guests.

For these reasons, I believe that including children would make the reception more welcoming and memorable for everyone.`,
  },
  'ws-149': {
    choice: 1,
    text: `For our family reunion, I would choose renting a community hall in town (Option B).

My principal reason is that a hall would be accessible to every generation. Several of our older relatives have mobility problems, and a weekend of sleeping in tents, walking on uneven trails and using basic washroom facilities would be exhausting, if not impossible, for them. A reunion is meant to bring the whole family together, so it should not exclude the very people who are often its heart.

In addition, a hall offers comfort and reliability. Young children could nap in a quiet corner, food could be kept refrigerated, and we would not have to worry about rain, mosquitoes or extreme heat ruining the day. Planning would also be considerably simpler than coordinating camping equipment for dozens of relatives.

I recognize that a camping trip would offer memorable outdoor activities. However, those who love camping could organize a separate trip afterwards, while the main reunion remains comfortable for everyone.

In conclusion, a community hall is the most inclusive and practical choice for a gathering of our whole family.`,
  },
  'ws-151': {
    choice: 0,
    text: `I would vote for switching to a Secret Santa gift exchange (Option A).

The most obvious reason is the financial pressure our current tradition creates. As our family has grown, buying a present for every relative has become extremely expensive, particularly for younger members who are students or starting families. A single $50 gift would allow everyone to participate comfortably without going into debt in January.

Furthermore, Secret Santa would make the gifts themselves more meaningful. Instead of rushing to buy dozens of small, impersonal items, each person could take the time to choose one thoughtful present for a single relative. The excitement of guessing who bought each gift would also add a new element of fun to our celebrations.

I understand that some relatives feel this change would make the holidays less special. However, the true spirit of the holidays lies in spending time together, not in the number of presents under the tree. We could even continue buying small gifts for the youngest children, so they do not feel any difference.

For these reasons, Secret Santa is the more sensible and enjoyable tradition for our family.`,
  },

  // ---------- Food & Dining ----------
  'ws-021': {
    choice: 0,
    text: `I firmly support a lunch menu focused on organic and locally sourced foods (Option A).

The main purpose of a school lunch program is to keep students healthy, and this menu addresses that goal directly. Fresh, local produce generally contains fewer preservatives and retains more nutrients, since it does not travel thousands of kilometres before reaching the plate. Well-nourished students concentrate better in class and have more energy for afternoon activities.

What is more, this approach would benefit the wider community. Buying from local farmers supports the regional economy and reduces the environmental impact of long-distance transportation. The school could even organize visits to nearby farms, turning lunch into a valuable lesson about where food comes from.

Admittedly, international cuisines would expose students to different cultures. Nevertheless, there is no reason why this exposure must replace a healthy, sustainable menu. The school could hold an international food day each month, while keeping local ingredients as the foundation of everyday meals.

All in all, an organic and local menu would best promote both student health and sustainability.`,
  },
  'ws-069': {
    choice: 0,
    text: `In my opinion, the school should provide free healthy meals to all students (Option A).

The most pressing reason is that hunger is a real obstacle to learning. A surprising number of children arrive at school without breakfast or with very little food for lunch, often because their families are struggling financially. A hungry child cannot concentrate, and no amount of nutrition education will help a student who simply does not have enough to eat.

Furthermore, offering meals to every student, rather than only to low-income families, removes any stigma. Children are not singled out as "poor", and everyone eats the same nutritious food together. Over time, students would naturally become accustomed to balanced meals, which is perhaps the most effective way to build healthy eating habits.

I acknowledge that cooking and nutrition classes would teach valuable lifelong skills. However, knowledge alone is of limited use if students cannot afford healthy ingredients at home. Ideally, the school could introduce classes later, once every child's basic needs are met.

Therefore, I am convinced that free healthy meals would have the greatest and most immediate impact.`,
  },
  'ws-092': {
    choice: 0,
    text: `I would strongly encourage the restaurant to bring back printed paper menus (Option A).

The primary reason is accessibility. As a family restaurant, it serves customers of all ages, and many seniors are not comfortable using smartphones or simply do not own one. Some customers may also have a weak internet connection or a phone with a dead battery. No one should feel embarrassed or excluded because they cannot read the menu at their own table.

Furthermore, paper menus create a far more pleasant dining experience. Families can look at the menu together, discuss their choices and point out dishes to one another. Squinting at a small screen, by contrast, encourages everyone to reach for their phones, and conversation quickly gives way to notifications and messages.

I understand that QR codes save printing costs and make price changes easy. Still, the restaurant could print simple, durable menus and keep the QR code as an optional alternative for those who prefer it, satisfying both groups of customers.

For these reasons, I believe paper menus are essential to keeping the restaurant welcoming for every customer.`,
  },
  'ws-102': {
    choice: 1,
    text: `In my view, the new café should furnish its seating area with small private tables (Option B).

My main reasoning is that most people visit a café to spend time with someone they already know. Whether it is two friends catching up, a couple on a date or colleagues holding an informal meeting, customers generally want to talk without strangers sitting right beside them. Long communal tables make such private conversations uncomfortable, and many people would simply go elsewhere.

In addition, small tables are far more flexible. Staff can push two or three together for a larger group, or keep them separate for individuals working quietly. Communal tables, on the other hand, are awkward for anyone who wants to read, study or make a phone call.

Admittedly, communal seating fits more customers and may encourage some conversation between neighbours. However, a café's success depends on whether customers enjoy the experience and return, not merely on how many seats it has.

For these reasons, I am confident that private tables would make the café more comfortable and, in the long run, more successful.`,
  },
  'ws-111': {
    choice: 0,
    text: `I would support the chef's idea of a seasonal menu that changes throughout the year (Option A).

The most compelling reason is quality. Ingredients that are in season locally are picked at their peak, so they are fresher and far more flavourful than produce shipped across the continent. A menu built around strawberries in summer, squash in autumn and root vegetables in winter would allow the chef to serve dishes at their very best.

Moreover, a changing menu gives regular customers a reason to return. Many of us dine at the same restaurant repeatedly, and even our favourite dishes can become monotonous. Knowing that new creations will appear every season would generate excitement and keep the restaurant feeling fresh.

I understand the manager's concern that regulars want their favourites. The restaurant could keep three or four signature dishes on the menu all year, while rotating the rest. As for prices, seasonal ingredients are often cheaper when abundant, which could actually help to keep costs stable.

In conclusion, a seasonal menu would offer fresher food and a more exciting dining experience.`,
  },
  'ws-119': {
    choice: 0,
    text: `I would support limiting laptop use to one hour during the busiest times of the day (Option A).

The key issue is fairness. A coffee shop has a limited number of seats, and when a few customers occupy tables for hours after buying a single drink, others who would like to sit down and enjoy their coffee are turned away. This not only frustrates customers but also costs the owner a great deal of business during the peak hours that matter most.

Moreover, the rule is quite reasonable because it applies only at busy times. Students and remote workers would still be welcome to work for as long as they like during quieter periods, such as mid-afternoon. Even during the rush, an hour is ample time to answer emails or finish a short task.

Some may argue that this policy would drive away loyal customers. Yet a coffee shop is not a public library, and most people understand that a business must be able to serve everyone. Those who need longer could also buy additional items to justify their stay.

Overall, a one-hour limit at peak times is a fair compromise that benefits the majority of customers.`,
  },
  'ws-127': {
    choice: 1,
    text: `In my view, the diner should add a dinner menu and stay open later (Option B).

The most important reason is that this option would attract an entirely new group of customers. At present, the diner is closed by mid-afternoon, so people who work during the day never have a chance to visit. Staying open in the evening would allow it to serve families, office workers and couples looking for a casual dinner, considerably increasing its business.

Furthermore, serving breakfast all day would not necessarily bring in many new customers. Those who love breakfast are already well served in the morning, and few people want pancakes or eggs for their main meal at six o'clock. The diner would simply be spreading its existing customers over more hours.

Admittedly, adding a dinner menu would require more staff and ingredients. However, the evening is when most people dine out and spend the most money, so the extra revenue would likely more than cover these costs. Popular breakfast items could even remain available in the evening for those who crave them.

Therefore, I believe a dinner menu is the smarter way to grow the business.`,
  },
  'ws-134': {
    choice: 1,
    text: `For our end-of-year dinner, I would prefer a served three-course set menu (Option B).

To begin with, a set menu would make the evening feel truly special. Our end-of-year dinner is a chance to celebrate the team's achievements, and being served at the table creates an elegant atmosphere that a buffet cannot match. Instead of queuing with plates in hand, employees could remain seated and enjoy uninterrupted conversation with colleagues they rarely see.

Moreover, a set menu would considerably reduce food waste. Buffets typically prepare far more food than guests can eat, and much of it is thrown away at the end of the night. A plated meal, on the other hand, is prepared in exact quantities, which is both more economical and more environmentally responsible.

I recognize that a buffet offers greater choice, which matters to guests with dietary restrictions. However, the committee could simply ask employees to select from two or three options in advance, including vegetarian and allergy-friendly dishes.

All things considered, a set menu would provide a more refined, sustainable and enjoyable evening.`,
  },
  'ws-141': {
    choice: 1,
    text: `I would support replacing tips with a fixed 15% service charge (Option B).

My primary reason is fairness to all staff. A meal is the result of teamwork, yet under the tipping system the servers receive almost all of the extra income, while cooks and dishwashers, whose work is equally essential, receive little or nothing. Sharing the service charge equally would recognize everyone's contribution and could help the restaurant retain skilled kitchen staff.

Moreover, a fixed charge would give employees a more stable and predictable income. Tips can vary dramatically from one evening to another, depending on the number of customers and even on the server's appearance, which is hardly a fair basis for anyone's pay. A guaranteed share of every bill would allow staff to plan their finances with confidence.

Admittedly, some customers like using tips to reward excellent service. However, good service would still be encouraged through management, training and customer feedback, and customers would be spared the awkwardness of calculating a tip at the end of the meal.

For these reasons, a service charge is the fairer and more transparent system.`,
  },
  'ws-148': {
    choice: 0,
    text: `I believe the restaurant should follow the new chef's proposal and reduce its menu to about fifteen dishes (Option A).

The most persuasive argument is that a smaller menu almost always means better food. With more than eighty dishes, the kitchen must stock an enormous range of ingredients, many of which sit in storage for days before being used. Focusing on fifteen dishes would allow the chef to buy fresh ingredients daily and perfect every recipe, ensuring consistently high quality.

In addition, a shorter menu would reduce waste and speed up service. Fewer ingredients mean less food spoiling, which lowers costs and is better for the environment. The kitchen would also work more efficiently, so customers would wait less for their meals.

I understand that some regular customers fear losing their favourite dishes. Perhaps the chef could survey customers to identify the most popular items and keep those on the new menu, or introduce them occasionally as specials.

In conclusion, a carefully selected menu would improve both the quality of the food and the overall dining experience.`,
  },
  'ws-156': {
    choice: 1,
    text: `In my opinion, the restaurant should require a $20 deposit per person for reservations (Option B).

The fundamental problem with no-shows is that they cost the restaurant real money. When a table for six sits empty on a busy Saturday night, the restaurant loses hundreds of dollars and must turn away other customers who would gladly have taken those seats. A deposit makes customers think twice before booking a table they may not use.

Moreover, a deposit is entirely fair to honest customers. Since the amount is deducted from the final bill, anyone who arrives as planned pays nothing extra. Only those who fail to show up without notice would lose their deposit, which seems a reasonable consequence.

Admittedly, reminder messages are a friendlier approach. However, many customers already receive reminders from other businesses and simply ignore them, so they are unlikely to solve the problem on their own. The restaurant could also refund deposits when customers cancel at least twenty-four hours in advance.

For these reasons, I believe a deposit is the most effective way to protect the restaurant and its customers.`,
  },

  // ---------- Environment & Nature ----------
  'ws-030': {
    choice: 1,
    text: `In my view, the company should begin by implementing energy-saving technologies such as smart thermostats and LED lighting (Option B).

The most convincing argument is the speed and certainty of the return. LED bulbs use a fraction of the electricity of conventional lighting, and smart thermostats automatically lower heating and cooling when buildings are empty, for instance overnight and at weekends. These upgrades are relatively inexpensive, can be installed within weeks and typically pay for themselves in a year or two.

Furthermore, reducing consumption is the logical first step in any sustainability plan. Generating clean energy is admirable, but there is little sense in producing solar power only to waste it in poorly managed buildings. Once the company uses energy efficiently, it will need far fewer panels should it decide to install them later.

Granted, solar panels would visibly demonstrate the company's commitment to clean energy. They do, however, require a substantial upfront investment, and their output in our climate drops considerably during the long winter months.

Taking everything into account, energy-saving technology offers the quickest, most reliable route to lower costs and a smaller environmental footprint.`,
  },
  'ws-038': {
    choice: 0,
    text: `I would strongly recommend that the company focus on eliminating single-use plastics (Option A).

First and foremost, this strategy tackles the problem directly. Plastic cups, cutlery and packaging pollute oceans and landfills for centuries, and every item the company stops using is a tangible reduction in waste. Carbon offsets, by contrast, allow a company to keep polluting while paying others to compensate, and some offset projects have been criticized for delivering far smaller benefits than they promise.

Beyond that, a plastic-free initiative involves employees and customers personally. When staff bring reusable mugs and customers receive products in recyclable packaging, everyone becomes part of the effort. This visible change can shape habits beyond the workplace and enhance the company's reputation as a genuinely responsible business.

It is true that offset programs address climate change on a global scale. Yet a company's credibility depends on reducing its own impact before purchasing credits elsewhere. Offsets could perhaps be considered later, once internal improvements have been made.

For these reasons, I believe eliminating single-use plastics is the more honest and effective path to sustainability.`,
  },
  'ws-044': {
    choice: 1,
    text: `In my opinion, the city should focus on improving energy efficiency in buildings (Option B).

The fundamental reason is that the cleanest energy is the energy we never use. In our cold climate, a large proportion of the city's emissions comes from heating poorly insulated homes and offices, where heat escapes through old windows, walls and roofs. Upgrading insulation and heating systems would cut this waste dramatically and lower residents' utility bills at the same time.

Moreover, efficiency projects deliver results quickly and create local jobs. Retrofitting can begin immediately in thousands of buildings, employing local contractors and electricians, whereas wind and solar facilities can take years to plan, approve and construct. Air quality would therefore improve much sooner.

Some may argue that renewable power is essential for a carbon-free future, and I do not dispute this. However, if the city builds new facilities while buildings continue to waste energy, it will need far more capacity than necessary. Efficiency should come first, with renewables following once demand has been reduced.

Ultimately, improving building efficiency offers the most immediate and cost-effective way to reduce the city's carbon footprint.`,
  },
  'ws-053': {
    choice: 1,
    text: `I would encourage the city to offer incentives for residents who recycle (Option B).

My main reason is that positive motivation tends to work better than compulsion. When residents receive a discount on their utility bills or vouchers for local businesses, recycling becomes a rewarding habit rather than an obligation. People are far more likely to sort their waste carefully when they can see a direct benefit, and this enthusiasm encourages neighbours to follow suit.

Furthermore, mandatory recycling would be difficult and costly to enforce. The city would need inspectors to check bins and issue fines, which would create resentment and consume funds that could be spent on better recycling facilities. Some residents might even respond by placing recyclables in the general waste to avoid penalties for sorting mistakes.

Supporters of a mandatory program might argue that it would guarantee participation. Still, rules without public support rarely achieve lasting results. Incentives, combined with clear education campaigns, would build genuine commitment instead.

For these reasons, I am confident that rewarding residents is the most effective way to increase recycling and promote sustainability.`,
  },
  'ws-055': {
    choice: 0,
    text: `For our school's environmental initiative, I would choose to start a garden and composting program (Option A).

The greatest strength of this program is that students learn by doing. Planting seeds, tending vegetables and watching food scraps turn into rich compost show children the natural cycle in a way that no textbook can. This hands-on experience makes concepts such as soil health, waste reduction and sustainable farming genuinely memorable.

In addition, a garden can be integrated into almost every subject. Science classes could study plant growth, mathematics students could measure plots and track harvests, and the produce could even be used in cooking lessons or donated to local food banks. Students would also gain a deeper appreciation of where their food comes from.

To be fair, a recycling program would reduce the school's waste more directly. However, many students already recycle at home, so it would add little that is new. A garden, on the other hand, would inspire curiosity and responsibility, and composting itself would reduce food waste significantly.

Therefore, I believe a garden and composting program would have the most lasting educational impact.`,
  },
  'ws-073': {
    choice: 1,
    text: `In my view, the city should develop a series of smaller community gardens and green spaces throughout the city (Option B).

The decisive factor is accessibility. A single large park, however impressive, would only be within walking distance of the residents who live nearby. Seniors, parents with small children and people without cars would struggle to reach it regularly. Smaller spaces spread across many neighbourhoods would bring nature within a few minutes' walk of almost everyone.

Moreover, local green spaces strengthen communities. Residents who share a neighbourhood garden meet one another, cooperate on planting and take pride in caring for their surroundings. These everyday encounters build relationships that a large park, where most visitors are strangers, rarely encourages.

Granted, a central park could offer sports facilities and space for large gatherings. Nevertheless, our city already has several sports fields, and many neighbourhoods have no green space at all. Spreading the investment would address this inequality far more effectively.

In conclusion, a network of smaller green spaces would ensure that every resident, not only those living downtown, can enjoy the benefits of nature.`,
  },
  'ws-086': {
    choice: 1,
    text: `In my opinion, the city should invest in green energy projects such as solar and wind (Option B).

The most compelling reason is the scale of the impact. Burning fossil fuels for electricity is one of the largest sources of greenhouse gas emissions, so replacing them with renewable energy would reduce the city's carbon footprint far more than improved recycling ever could. Recycling, while worthwhile, deals with only a small proportion of total emissions.

Furthermore, renewable energy is a long-term investment that pays for itself. Once solar panels and wind turbines are installed, the sun and wind are free, which would protect residents from rising energy prices for decades. These projects would also create skilled jobs and attract environmentally conscious businesses to the city.

Of course, recycling and waste reduction remain important, and I would not suggest abandoning them. However, existing recycling programs can continue with modest funding, whereas clean energy requires the kind of major investment that only a dedicated initiative can provide.

For these reasons, I firmly believe green energy is the most meaningful way for our city to address climate change.`,
  },
  'ws-165': {
    choice: 1,
    text: `I would prefer the city to reward recycling with points that can be used at local businesses (Option B).

The main advantage of this program is that it would support our local economy. Every time residents redeemed their points at neighbourhood shops and restaurants, money would flow back into small businesses that have struggled in recent years. In this way, a single program would benefit both the environment and the community.

Furthermore, points could be more motivating than small cash refunds. A few cents per bottle hardly feels worth the effort, whereas collecting points towards a free coffee or a restaurant discount creates a sense of achievement and encourages people to keep recycling regularly. Many popular loyalty programs work precisely this way.

Some might object that cash is simpler and can be spent anywhere. That is true, but it would also do nothing to strengthen local businesses, and many people would barely notice a modest cash refund. The city could also allow residents to donate their points to local charities.

Overall, a points system would encourage recycling while also giving our community a valuable economic boost.`,
  },
  'ws-175': {
    choice: 1,
    text: `In my view, the city should install floating barriers in the river (Option B).

The key advantage of barriers is that they work continuously. Plastic enters the river every day, from storm drains, littering and strong winds, and floating barriers would capture it around the clock, before it ever reaches the lake. Drones, by contrast, can only map garbage; collection would still depend on volunteer teams who may be available only on weekends.

Moreover, barriers are a proven, low-maintenance solution. Similar systems have been used successfully in cities around the world, and once installed, they simply require regular emptying. Relying on volunteers, however dedicated, is unpredictable, since enthusiasm often fades after the first few months.

It is true that drones represent exciting new technology and could locate waste in hard-to-reach areas. Nonetheless, the main goal is to stop plastic from reaching the lake, and barriers address this far more directly. Drones could perhaps be added later to support the barriers.

All things considered, floating barriers offer a reliable and long-lasting way to keep our river and lake clean.`,
  },
  'ws-178': {
    choice: 1,
    text: `I firmly believe the research budget should be spent on solving problems on Earth (Option B).

My first and most important reason is urgency. Climate change is already causing floods, wildfires and droughts that affect millions of people, including many Canadians. Research into cleaner energy, sustainable agriculture and pollution control could save lives and protect communities within years, whereas a colony on Mars remains, at best, a distant possibility.

Secondly, it makes little sense to plan an escape to another planet while neglecting our own. Mars has no breathable air, extreme temperatures and dangerous radiation; even a severely damaged Earth would remain far more hospitable. Preserving the planet we already have is surely the most realistic way to secure humanity's future.

Supporters of Mars research may point out that space exploration often leads to unexpected technological breakthroughs. This is a fair point, but focused research on Earth's problems can generate innovations just as valuable, and with far more immediate benefits.

For these reasons, I am convinced that investing in our own planet is the wiser and more responsible choice.`,
  },
  'ws-179': {
    choice: 0,
    text: `In my opinion, the council should fund the protection and restoration of coastal ecosystems (Option A).

The most compelling reason is that these ecosystems are under immediate threat. Wetlands and kelp forests are disappearing because of pollution, development and rising temperatures, and once destroyed, they can take decades to recover, if they recover at all. Acting now would protect habitats that countless species of fish, birds and marine mammals depend on.

Furthermore, healthy coastal ecosystems directly benefit Canadians. They support the fishing industry and coastal communities, filter pollutants from the water and protect shorelines from storms and erosion. Kelp forests and wetlands also absorb significant amounts of carbon, helping to combat climate change.

Granted, deep-sea technology could lead to fascinating discoveries about the ocean floor. However, exploration can be postponed without serious consequences, whereas the loss of coastal ecosystems cannot easily be reversed. Underwater robots will still be available in ten years; a vanished kelp forest may not.

For these reasons, I firmly believe that protecting coastal ecosystems is the most urgent and valuable use of this funding.`,
  },
  'ws-183': {
    choice: 1,
    text: `In my view, the town should build wind turbines on the hills outside town (Option B).

The deciding factor is reliability throughout the year. Since our town's main goal is to reduce electricity costs, we need a source that produces energy when we need it most. In winter, when days are short and demand for heating and lighting is highest, solar panels produce very little power. Wind, on the other hand, is often strongest during the colder months.

Moreover, the turbines would generate more energy overall, which means a faster return on the investment and greater savings for residents. Any surplus electricity could even be sold to the provincial grid, creating additional income for the town.

I understand that some residents are concerned about noise and the change to the landscape. However, the turbines would be located on hills outside town, well away from most homes, and modern turbines are considerably quieter than older models. Many communities have also found that people quickly grow accustomed to them.

All in all, wind turbines would provide more dependable energy and greater savings for our town.`,
  },
  'ws-185': {
    choice: 0,
    text: `I would vote for creating community gardens in our parks (Option A).

The main reason is that community gardens offer benefits that go far beyond food production. They give residents a chance to spend time outdoors, get gentle exercise and meet their neighbours, which is especially valuable for seniors and newcomers who may feel isolated. A vertical farm, however efficient, would be operated by a company, so residents would simply remain customers.

In addition, gardens are inexpensive to create and maintain. They require little more than soil, water and volunteers, whereas an indoor vertical farm involves expensive buildings, lighting and climate control, which consume a great deal of energy. The city could open dozens of gardens for the cost of one high-tech facility.

To be fair, a vertical farm would produce more vegetables throughout the year, including in winter. Yet the goal of increasing local food production can also be met by gardens, and they teach residents, particularly children, valuable skills about growing their own food.

For these reasons, community gardens would deliver the greatest overall benefit to our city.`,
  },
  'ws-188': {
    choice: 1,
    text: `In my opinion, the city should use the grant to plant thousands of trees and create green spaces (Option B).

The greatest advantage of this project is that it offers multiple benefits at once. Trees absorb carbon dioxide, but they also cool streets during increasingly frequent summer heatwaves, filter air pollution and absorb rainwater that would otherwise flood streets and basements. No other investment addresses so many climate-related problems simultaneously.

Furthermore, green spaces improve residents' daily lives. Shaded streets and parks encourage people to walk and cycle, and research has repeatedly linked access to nature with better mental and physical health. Neighbourhoods with more trees are also more attractive places to live, which can raise property values.

Admittedly, solar panels on public buildings would reduce emissions and save the city money on electricity. However, energy upgrades could be financed through other programs and gradually pay for themselves, whereas large-scale tree planting rarely receives funding without a grant such as this one.

Therefore, investing in trees and green spaces is the most valuable way to fight climate change and improve life in our city.`,
  },

  // ---------- Technology & Online ----------
  'ws-048': {
    choice: 0,
    text: `I would recommend that the school provide every student with a tablet or laptop (Option A).

The primary reason is equal access to learning. Today, research, assignments and even textbooks are increasingly online, yet many families cannot afford a device for each child. Students without a computer at home fall behind their classmates through no fault of their own. Providing devices to everyone would ensure that all students have the same opportunities.

Moreover, personal devices allow students to learn at their own pace. They can revisit lessons, practise skills with educational apps and complete projects independently, both at school and at home. These experiences also develop digital skills that are essential in almost every career today.

Granted, interactive whiteboards and projectors can make lessons more engaging. Still, they are controlled mainly by the teacher, so students remain passive observers for much of the time. Many classrooms also already have basic projectors, so the improvement would be relatively modest.

In short, giving each student a device would have the greatest and most equitable impact on learning.`,
  },
  'ws-065': {
    choice: 1,
    text: `Of the two tools, I would choose a project management tool with integrated communication features (Option B).

The decisive advantage is organization. A messaging app allows quick conversations, but important decisions and files are easily buried under hundreds of messages, so employees waste time scrolling to find what was agreed. A project management tool links each discussion to a specific task, deadline and person responsible, so information remains clear and easy to locate.

What is more, this tool would help managers and teams track progress. Everyone could see at a glance which tasks are complete, which are delayed and where help is needed, reducing the need for frequent status meetings. This transparency would streamline workflows far more effectively than instant messaging alone.

Messaging apps are undoubtedly faster for casual exchanges. However, most project management tools now include chat features as well, so employees would still be able to communicate in real time when necessary.

Overall, a project management tool would improve both collaboration and efficiency, making it the better long-term investment for our company.`,
  },
  'ws-074': {
    choice: 1,
    text: `I believe the company should introduce a company-wide messaging platform (Option B).

The most important benefit is speed. Newsletters and email updates are one-way communication; employees receive information but cannot easily respond or discuss it. A messaging platform would allow colleagues to ask questions, share updates and solve problems within minutes rather than waiting days for email replies.

Moreover, a shared platform would break down barriers between departments. At present, teams often work in isolation and only discover overlapping projects by chance. Open channels organized by topic would allow employees from different departments to collaborate naturally and learn from one another's work, which is exactly what our communication strategy needs.

Admittedly, newsletters are a useful way to share important announcements, and some employees may find constant messages distracting. However, the platform itself could include an announcements channel, and notification settings can be adjusted so that employees are not overwhelmed.

For these reasons, a messaging platform would improve both internal communication and teamwork far more than newsletters alone.`,
  },
  'ws-089': {
    choice: 0,
    text: `In my view, the company should invest in research and development for new products (Option A).

The most persuasive reason is that innovation is what keeps a company relevant in the long term. Markets change rapidly, and products that are popular today may become obsolete within a few years. Companies that only refine existing products risk being overtaken by competitors who introduce something genuinely new, as has happened to many once-dominant brands.

In addition, new products open up new markets and revenue streams. By developing solutions to customer needs that are not yet met, the company could attract entirely new groups of customers instead of competing for the same ones. This diversification would also make the business more resilient if demand for its current products declines.

It is true that upgrading existing products carries less risk and delivers quicker results. Nevertheless, incremental improvements can only extend a product's life for so long. A balanced approach might reserve some resources for upgrades, but the main focus should be on creating the products of the future.

Therefore, I firmly believe that investing in research and development is essential for sustained growth.`,
  },
  'ws-094': {
    choice: 1,
    text: `In my opinion, the company should keep the AI reply feature turned off (Option B).

My main concern is the quality of our communication. Emails to clients and colleagues often require careful wording, an awareness of context and a personal touch. Suggested replies, however convenient, tend to be generic and may even misunderstand the original message. If employees grow accustomed to clicking "send" without reading carefully, mistakes and misunderstandings could easily damage professional relationships.

Furthermore, relying on automated replies could weaken employees' own communication skills. Writing a thoughtful response encourages staff to consider the issue properly, whereas one-click answers make it tempting to respond automatically without really engaging with the problem.

Supporters argue that the feature would save time on routine messages, and that is a fair point. Yet typing a short reply such as "Thank you, I will look into it" takes only a few seconds, so the time saved would be minimal compared with the potential risks.

For these reasons, I believe the company should keep this feature switched off, at least until it can be shown to be reliable.`,
  },
  'ws-104': {
    choice: 1,
    text: `In my view, the streaming service should release one new episode every week (Option B).

The most compelling reason is that a weekly release keeps the show in the conversation for longer. When all episodes appear on the same day, many viewers finish the series within a weekend, and public interest fades almost immediately. Releasing episodes over ten weeks, by contrast, gives audiences time to discuss each episode, speculate about what will happen next and recommend the show to friends.

Furthermore, weekly releases help subscribers stay on the platform. Viewers who are following a series are less likely to cancel their subscription in the middle of a season, which benefits the company financially and allows it to keep producing high-quality Canadian content.

I acknowledge that some viewers enjoy watching an entire season at once. However, they could simply wait until all episodes have been released and then watch them together, so the weekly approach would not prevent them from enjoying the series in their preferred way.

Overall, a weekly release would build excitement, strengthen the show's success and benefit both viewers and the service.`,
  },
  'ws-113': {
    choice: 1,
    text: `I believe the app should turn autoplay off by default (Option B).

My foremost reason is that people should make conscious choices about how they spend their time. Autoplay is designed to keep users watching, and many people find themselves losing an hour or more to videos they never intended to see. Turning it off would give users a natural pause at the end of each video, allowing them to decide whether they really want to continue.

This is particularly important for children and teenagers. Parents frequently struggle to limit their children's screen time, and an endless stream of videos makes it considerably harder. Excessive screen time has been linked to poor sleep and reduced concentration, so a simple default setting could make a real difference to young users' well-being.

Some users enjoy autoplay because it is convenient, and their preference deserves respect. Fortunately, changing the setting takes only a few seconds, so anyone who wants autoplay could easily turn it back on.

In short, turning autoplay off by default would protect users without taking away anyone's freedom of choice.`,
  },
  'ws-121': {
    choice: 1,
    text: `In my opinion, the website should keep manual tagging by users (Option B).

The fundamental issue is privacy. Automatic face recognition would identify people in photos without their consent, including those who have never joined the website. Someone who appears in the background of a stranger's picture could suddenly be linked to their name and location, which raises serious concerns about safety and surveillance. Facial data, once collected, could also be misused or stolen in a security breach.

Furthermore, manual tagging respects personal choice. Under the current system, users decide whom to tag and people can ask to have tags removed. Many individuals, such as those escaping abusive relationships, have very good reasons for not wanting their images to be easily searchable.

Supporters of the new feature point out that it would save time and help users find photos of friends and family. While this is true, the convenience of a few seconds saved hardly outweighs the risks to people's privacy and security.

For these reasons, I firmly believe the website should continue to rely on manual tagging.`,
  },
  'ws-129': {
    choice: 1,
    text: `I would strongly prefer that the company keep live agents as the main form of support (Option B).

The most important reason is that internet problems are often complex and urgent. When a connection fails, customers may be unable to work, study or contact family, and they need a solution quickly. Chatbots handle simple questions reasonably well, but they frequently misunderstand unusual problems and respond with irrelevant answers, leaving customers more frustrated than before.

Moreover, a live agent can show empathy and use judgment. A person can recognize when a customer has been charged incorrectly, offer a credit or arrange a technician visit, decisions that a chatbot is typically unable to make. For many customers, particularly seniors, speaking with a real person is also far easier than typing to a computer program.

Admittedly, a 24-hour chatbot would be convenient for basic questions, such as checking a bill outside business hours. Perhaps the company could offer it as an additional option, while keeping enough live agents to avoid long waiting times.

For these reasons, live agents should remain the foundation of the company's customer support.`,
  },
  'ws-136': {
    choice: 1,
    text: `In my view, read receipts should be turned off by default (Option B).

The main reason is that read receipts create unnecessary pressure. When senders can see that a message has been read, they often expect an immediate reply, and the recipient may feel guilty or anxious if they need time to think or are simply busy. Messaging should fit around people's lives, not demand constant attention.

Moreover, turning receipts off by default protects privacy. Many users are unaware that the feature is enabled, so they reveal information about when they are online without realizing it. A default setting should be the one that respects users' privacy, leaving them free to share more information if they wish.

Some users find read receipts helpful for urgent messages, and I understand this. However, they could easily turn the feature on in their settings. For truly urgent matters, a phone call remains a far more reliable option than hoping someone sees a message.

To sum up, turning read receipts off by default would reduce stress and protect privacy, while still allowing users to choose for themselves.`,
  },
  'ws-143': {
    choice: 0,
    text: `I would support requiring all users to post with their real, verified names (Option A).

The primary reason is accountability. When people can hide behind nicknames, some feel free to post insults, spread rumours and attack others in ways they would never do face to face. Knowing that their real name is attached to every comment encourages people to think before they post and to express disagreement respectfully.

Furthermore, verified names would help reduce false information. Our city's discussion website is a place where residents share news about local events, safety issues and council decisions. If posts come from real, identifiable residents, readers can trust the information more and false accounts spreading misleading claims would be far easier to detect.

Admittedly, some people may feel uncomfortable sharing opinions publicly under their own names. However, a community website should encourage honest, constructive discussion among neighbours, and those with sensitive concerns could still contact moderators privately.

For these reasons, I believe verified names would make the website a more respectful and trustworthy place for everyone.`,
  },
  'ws-180': {
    choice: 1,
    text: `Given the recent phishing attacks, I believe cybersecurity training should be offered in person (Option B).

The main reason is that a live demonstration is far more memorable than online modules. When an expert shows how a convincing fake email is created and how quickly an attacker can access our systems, employees understand the danger in a way that slides and quizzes cannot convey. Online modules are often completed quickly and forgotten almost immediately.

In addition, an in-person workshop allows employees to ask questions about real situations. Many staff are unsure whether a particular email is suspicious or what to do after clicking a dangerous link. Discussing these concerns with an expert would give them practical, confident answers.

Granted, online training is more flexible and less disruptive. However, since several attacks have already succeeded, the company clearly needs training that actually changes behaviour. A single half-day workshop is a small price compared with the cost of another security breach.

In conclusion, in-person training would prepare employees far more effectively to recognize and prevent future attacks.`,
  },
  'ws-182': {
    choice: 0,
    text: `In my view, the agency should focus its main mission on Mars (Option A).

The most compelling reason is that Mars offers achievable, practical goals within a ten-year timeframe. Missions to study its soil, climate and potential water sources could reveal whether life ever existed there and lay the groundwork for future human exploration. These are concrete objectives that would produce measurable results within a decade.

In addition, preparing for human visits would drive technological innovation with benefits on Earth. Developing systems to recycle water, grow food in harsh conditions and protect people from radiation could improve agriculture, medicine and environmental technology here at home.

Admittedly, studying distant stars and galaxies would expand our understanding of the universe. However, powerful telescopes are already operating and producing valuable data, so deep-space research would continue even without being the agency's main focus.

Furthermore, a Mars mission captures public imagination like few other projects, inspiring young people to pursue careers in science and engineering.

For these reasons, I firmly believe Mars should be the agency's priority for the next ten years.`,
  },
};
