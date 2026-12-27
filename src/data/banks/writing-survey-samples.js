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

  // ---------- Health & Wellness ----------
  'ws-020': {
    choice: 1,
    text: `In my opinion, the company should provide the plan with higher premiums but lower deductibles (Option B).

The main advantage of this plan is financial security when employees need it most. Medical problems rarely arrive at a convenient time, and a sudden illness or injury can bring bills of several thousand dollars. With a high deductible, employees would have to pay a large share of these costs themselves, precisely when they are already under stress. Lower deductibles ensure that a health crisis does not also become a financial crisis.

Furthermore, predictable monthly payments make budgeting easier. Employees know exactly how much will be deducted from each paycheque, rather than facing unexpected expenses. This is especially valuable for employees with children or chronic conditions, who visit doctors regularly.

Granted, a low-premium plan would appear more affordable upfront and could suit young, healthy employees. However, it may discourage people from seeking medical care early, which can allow minor problems to become serious and expensive.

Therefore, I believe the plan with lower deductibles would offer employees greater protection and peace of mind.`,
  },
  'ws-024': {
    choice: 0,
    text: `I would recommend that the company offer group fitness classes at the office (Option A).

The most important factor is convenience. Many employees intend to exercise but struggle to find the time after long working days and family responsibilities. If classes are held at the office during lunch or right after work, there is no need to travel, and exercise becomes part of the daily routine rather than an extra commitment.

Moreover, group classes provide motivation and structure. A scheduled session with an instructor and colleagues makes it far more likely that people will attend regularly, since it is harder to skip a class when others are expecting you. These classes would also help employees from different departments get to know one another, which would improve team spirit.

It is true that gym memberships offer more choice of activities and schedules. However, studies show that many people who receive gym memberships rarely use them, so the company may end up paying for benefits that go to waste.

Overall, office fitness classes would encourage far more employees to stay active and healthy.`,
  },
  'ws-035': {
    choice: 1,
    text: `For our wellness challenge, I would strongly support the step-count challenge (Option B).

My main concern with a weight loss challenge is that it could do more harm than good. Weight is a sensitive personal matter, and competing publicly over it can make some colleagues feel embarrassed or pressured. It may even encourage unhealthy behaviours such as crash dieting, which is the opposite of what a wellness program should achieve.

A step-count challenge, by contrast, is inclusive and positive. Employees of every age, size and fitness level can participate, and the focus is simply on moving more. Walking is easy to fit into daily life, whether by taking the stairs, going for a lunchtime stroll or walking part of the way to work, and it brings well-documented benefits for heart health and mood.

Furthermore, steps are easy to track with a phone, and teams could compete together, which would build camaraderie.

In short, a step-count challenge would encourage healthier habits in a way that is fair, motivating and enjoyable for everyone.`,
  },
  'ws-046': {
    choice: 0,
    text: `In my view, the wellness program should focus on mental health support (Option A).

The most compelling reason is the growing level of stress in today's workplaces. Heavy workloads, tight deadlines and the difficulty of switching off from emails have made anxiety and burnout extremely common. Yet many employees suffer silently because counselling is expensive and they do not know where to turn. Providing access to professional support could make a profound difference to their well-being.

Furthermore, poor mental health has a direct impact on the company. Stressed employees are more likely to take sick leave, make mistakes and eventually resign. Investing in stress management workshops and counselling would therefore improve productivity and retention as well as employees' lives.

Physical health, of course, is also important. However, there are already many affordable ways for people to stay fit, such as walking, community sports and online workouts, whereas confidential mental health support is much harder to access independently.

For these reasons, I am convinced that focusing on mental health would bring the greatest benefit to both employees and the company.`,
  },
  'ws-056': {
    choice: 1,
    text: `I believe the city's public health campaign should focus on mental health awareness and support (Option B).

To begin with, mental health issues affect a remarkably large proportion of residents, yet they remain far less understood than physical health. Most people already know that they should eat well and exercise, as this message has been promoted for decades. By contrast, many still feel ashamed to talk about anxiety or depression, and they often do not know what local services are available.

Moreover, raising awareness can save lives. When residents learn to recognize warning signs in themselves and others, they are more likely to seek help early, before problems become severe. Providing information about counselling services and support groups would make help accessible to people who might otherwise struggle alone.

Admittedly, promoting healthy eating and exercise would help prevent chronic diseases. Interestingly, though, good mental health often encourages healthier lifestyles, as people who feel supported are more motivated to look after their bodies.

For these reasons, a mental health campaign would address the city's most pressing and neglected health need.`,
  },
  'ws-062': {
    choice: 0,
    text: `Since the main goal of this program is to reduce workplace accidents, I believe the company should focus on safety training and accident prevention (Option A).

The most persuasive reason is that safety training addresses the problem directly. Regular workshops ensure that employees know how to use equipment correctly, recognize hazards and respond quickly in an emergency. Even experienced staff can become careless over time, so frequent reminders and updated protocols are essential for preventing injuries.

Furthermore, accidents have serious consequences for everyone involved. An injured employee may suffer pain and lost income for months, while the company faces compensation costs, lower productivity and possible legal action. Preventing even a single serious accident would easily justify the cost of the training.

To be fair, a wellness program could reduce stress and burnout, which sometimes contribute to mistakes. Nonetheless, wellness activities do not teach employees the practical skills needed to work safely, and they could be introduced separately at a later stage.

In conclusion, safety training is the most effective way to protect employees and achieve the program's goal of reducing accidents.`,
  },
  'ws-096': {
    choice: 1,
    text: `I would vote for the fitness centre to buy new cardio machines (Option B).

The most pressing problem at the centre is the lack of equipment. During busy hours, members regularly wait fifteen minutes or more for a treadmill or bike, and many simply give up and leave. New machines would solve a problem that affects almost every member, every day, which would make memberships far more worthwhile.

Moreover, the current equipment is old and unreliable. Worn-out machines not only break down frequently but can also be unsafe, increasing the risk of injury. Modern cardio machines are more comfortable, offer built-in workout programs and track progress, which would motivate members to exercise more consistently.

Admittedly, a personal trainer would offer valuable advice, particularly for beginners. However, a single trainer could only work with a limited number of members, and plenty of reliable fitness guidance is available online. Members who want personal training could also book it privately.

For these reasons, new cardio machines would benefit the greatest number of members and improve the centre for everyone.`,
  },
  'ws-106': {
    choice: 1,
    text: `In my opinion, the room should be turned into a stretching and mobility area (Option B).

The main advantage is versatility. A stretching area with mats, foam rollers and balance equipment would serve a wide variety of members: athletes warming up, seniors working on their balance and anyone recovering from an injury. It could also host small yoga classes, adding new programs to the centre without the need for extra space.

Moreover, stretching and mobility work offers lasting health benefits. Many people neglect flexibility, which can lead to stiffness, back pain and injuries over time. Having a dedicated, well-equipped space would encourage members to include these exercises in their routines, especially if staff offered simple guidance on how to use the equipment.

Granted, a sauna would be a pleasant way to relax after a workout. However, it would be expensive to install and operate, and it might not be suitable for members with certain health conditions, such as heart problems or high blood pressure.

For these reasons, a stretching and mobility area would provide greater value for a larger number of members.`,
  },
  'ws-115': {
    choice: 0,
    text: `I believe the clinic should continue to accept walk-in patients (Option A).

The most important reason is that health problems are often unpredictable. When someone develops a high fever, an infection or a painful injury, they need to see a doctor that day, not next week. If the clinic switches to booked appointments only, many patients who cannot get a same-day slot will end up in hospital emergency rooms, which are already overcrowded.

Furthermore, a walk-in system is essential for people without a family doctor. In our area, many residents, including newcomers, have been on waiting lists for months, and the walk-in clinic is their only access to primary care. Restricting it to appointments would make it even harder for them to receive treatment.

Long waiting times are certainly frustrating. However, the clinic could reduce them by introducing an online check-in system, which would allow patients to reserve a place in the queue and arrive closer to their turn.

All things considered, keeping walk-in access is vital to ensure that everyone can see a doctor when they truly need one.`,
  },
  'ws-123': {
    choice: 1,
    text: `In my view, the company should create a group exercise studio (Option B).

The key advantage of a studio is that it would appeal to a much wider range of employees. A free-weights area mainly attracts those who already lift weights and feel confident using the equipment. Many colleagues, particularly beginners, find it intimidating. Classes such as yoga, Pilates and spinning, on the other hand, welcome all fitness levels, with an instructor showing participants exactly what to do.

Furthermore, group classes encourage regular attendance. Exercising alongside colleagues at a scheduled time makes it easier to stay committed, and it also creates opportunities to socialize and build relationships across departments. Yoga and Pilates have the added benefit of reducing stress and back pain caused by long hours at a desk.

I recognize that a free-weights area allows people to exercise whenever they like. However, a studio could also be open for individual use outside class times, so employees would not lose that flexibility.

For these reasons, a group exercise studio would encourage more employees to stay active and healthy.`,
  },
  'ws-131': {
    choice: 0,
    text: `I would support launching a mobile clinic to visit small towns and rural areas (Option A).

The most compelling reason is fairness. Residents of rural communities often have no clinic nearby, so seeing a doctor can mean driving for hours, taking an entire day off work and paying for fuel. For seniors who no longer drive and families without a car, the journey may be impossible, and as a result, health problems go untreated until they become serious.

Moreover, a mobile clinic would focus resources where they are needed most. City residents already have several options, including walk-in clinics and pharmacies. Bringing a doctor and nurse directly to underserved communities would make a far greater difference to people's health than adding weekend hours in a city that is already relatively well served.

It is true that weekend hours would help working people who cannot visit on weekdays. Still, these residents at least have access to some care, whereas many rural residents have almost none.

In conclusion, a mobile clinic would close the gap in access to health care and benefit the people who need it most.`,
  },
  'ws-138': {
    choice: 0,
    text: `In my opinion, the clinic should offer longer, twenty-minute appointments (Option A).

The main reason is the quality of care. Ten minutes is rarely enough time for a doctor to listen carefully, ask follow-up questions and explain a diagnosis. Patients often feel rushed and leave without mentioning all of their concerns, and doctors may miss important details. Longer appointments would allow a more thorough examination and a proper conversation about treatment.

Moreover, longer appointments could actually save time overall. At present, many patients have to book several separate visits because the clinic limits each appointment to a single issue. Being able to discuss multiple concerns at once would reduce repeated visits and make the system more efficient.

Admittedly, patients might have to wait somewhat longer to get an appointment. However, urgent cases could still be accommodated through a few same-day slots reserved each morning, so those with pressing problems would not be left waiting.

For these reasons, I believe twenty-minute appointments would provide better care and greater satisfaction for patients.`,
  },
  'ws-145': {
    choice: 1,
    text: `I would vote for the new benefit to cover counselling (Option B).

The most convincing argument is that mental health support is both vital and difficult to afford. A session with a psychologist can cost well over a hundred dollars, so many people who are struggling with stress, anxiety or grief never seek help. Covering these sessions would remove the financial barrier and encourage employees to get support before problems become overwhelming.

Furthermore, mental health affects every aspect of work. Employees who are dealing with burnout or personal difficulties often find it hard to concentrate, make more mistakes and take more sick days. Providing counselling would therefore benefit the company as much as the individual.

Granted, physiotherapy is very useful for people with injuries or back pain, which are common among office workers. However, many such problems can be prevented through simple exercises, better posture and ergonomic equipment, which the company could also provide at low cost.

To sum up, covering counselling would address one of the most widespread and costly health challenges employees face today.`,
  },
  'ws-153': {
    choice: 1,
    text: `In my view, the van service should operate on demand with advance booking (Option B).

The most important reason is accessibility. Many seniors and people with disabilities have great difficulty getting to a fixed stop, especially in winter, when sidewalks are covered in snow and ice. Being picked up directly at home would remove this obstacle entirely and make the service truly accessible to the people it is designed for.

Furthermore, medical appointments are scheduled at many different times. A fixed timetable would force passengers to arrive very early or wait for hours after their appointment, which can be exhausting for those who are unwell. An on-demand service would match each ride to the passenger's actual appointment time.

Admittedly, booking a day in advance requires some planning, and a fixed schedule may seem simpler. However, most medical appointments are arranged days or weeks ahead, so booking the van at the same time would be easy. Family members could also help with bookings when necessary.

For these reasons, an on-demand service would be far more convenient, comfortable and safe for its users.`,
  },
  'ws-170': {
    choice: 0,
    text: `I believe the clinic should switch to digital health records (Option A).

The most significant benefit is faster, safer care. With digital records, a specialist or hospital can instantly see a patient's medical history, allergies and medications. In an emergency, this information could save lives. Paper files, by contrast, must be photocopied, faxed or mailed, which causes delays, and they can easily be misplaced or misread because of illegible handwriting.

Moreover, patients would benefit from viewing their own test results online. Instead of waiting days for a phone call or booking an appointment simply to hear that everything is normal, they could check their results as soon as they are available. This would also free up time for doctors and staff.

I understand that some patients are concerned about privacy and data breaches. However, paper records are not perfectly safe either; they can be lost, stolen or destroyed in a fire. Modern digital systems use strong encryption and access controls, which offer better protection when properly managed.

Overall, digital records would make health care more efficient, accurate and convenient for patients.`,
  },
  'ws-176': {
    choice: 0,
    text: `In my view, genetic testing should be limited to medical purposes (Option A).

The primary concern is the sensitivity of genetic information. A person's DNA reveals not only their own health risks but also information about their parents, siblings and children. When companies sell tests directly to the public, this data may be stored, shared or sold to third parties, with little control over how it is used. Once genetic data is exposed, it cannot be changed like a password.

Secondly, genetic results can be confusing and distressing without professional guidance. A test might suggest an increased risk of a serious disease, leaving people anxious and uncertain about what it means. When tests are ordered by a doctor, patients receive proper interpretation, counselling and advice on preventive measures.

Admittedly, many people are curious about their ancestry and personal traits, and restricting access may seem overly cautious. However, the potential harm to privacy and well-being outweighs the benefits of satisfying curiosity.

For these reasons, I firmly believe genetic testing should remain a medical service rather than a consumer product.`,
  },

  // ---------- Leisure & Culture ----------
  'ws-018': {
    choice: 1,
    text: `I would choose an exhibit on the evolution of technology (Option B).

The most compelling reason is relevance to visitors' everyday lives. Almost everyone uses smartphones, computers and countless other devices, yet few people understand how these inventions developed. An exhibit tracing innovations from the printing press to artificial intelligence would help visitors see how technology has shaped the way we work, communicate and live.

Furthermore, a technology exhibit lends itself to interactive displays. Visitors could operate early machines, compare old and new devices and experiment with hands-on activities, which would make the museum particularly attractive to families and school groups. Interactive exhibits tend to draw larger crowds and encourage repeat visits.

Admittedly, an exhibit on ancient civilizations would showcase rare and fascinating artifacts. However, many museums already offer similar displays, whereas a well-designed technology exhibit would offer something distinctive and help the museum attract a younger audience.

For these reasons, I believe an exhibit on the evolution of technology would engage the widest range of visitors.`,
  },
  'ws-026': {
    choice: 1,
    text: `In my opinion, the city should develop a cultural centre showcasing local art, history and traditions (Option B).

The decisive advantage is uniqueness. Theme parks exist in many cities, and our city would struggle to compete with large, well-established parks elsewhere. A cultural centre, on the other hand, would offer something that visitors cannot find anywhere else: an authentic experience of our region's heritage. This distinctive identity is exactly what draws tourists to choose one destination over another.

Moreover, a cultural centre would benefit local residents and artists year-round. It could host exhibitions, workshops, performances and festivals, providing income and exposure for local artists and craftspeople. A theme park, by contrast, would largely benefit the company that operates it, and in our climate, many rides would close for much of the winter.

To be fair, a theme park might attract more families in the short term. Nonetheless, a cultural centre is a more sustainable investment that would strengthen the city's identity and draw visitors for generations.

For these reasons, I firmly support developing a cultural centre.`,
  },
  'ws-029': {
    choice: 0,
    text: `I would strongly support commissioning a series of murals by local artists (Option A).

The main advantage of murals is their visibility. Unlike a sculpture garden, which residents would need to make a special trip to visit, murals would transform walls along busy streets in many neighbourhoods. Thousands of people would encounter them every day on their way to work, school or the shops, bringing colour and life to areas that are currently dull or neglected.

Furthermore, murals are an excellent way to engage the community. Local artists could involve residents in choosing themes that reflect the neighbourhood's history and cultures, and young people could even help with the painting. This sense of ownership tends to reduce graffiti and vandalism, as residents take pride in protecting their art.

Granted, a sculpture garden would combine art and nature in an appealing way. However, sculptures are expensive to commission and install, so the same budget would produce far fewer works of art.

For these reasons, murals would beautify more of the city and involve far more residents.`,
  },
  'ws-045': {
    choice: 0,
    text: `In my view, the company should create a luxury theatre with reclining seats, gourmet food and premium services (Option A).

The main reason is that cinemas today must compete with home streaming. Most people can now watch new films on large televisions from the comfort of their own sofas. To persuade them to go out, a theatre needs to offer an experience that is clearly superior, and spacious reclining seats, high-quality food and attentive service do exactly that.

Moreover, a luxury theatre would appeal to a broad and profitable audience. Couples on a date night, friends celebrating a special occasion and professionals looking to relax would all be willing to pay higher prices for comfort. The added revenue from food and drinks would also make the business more financially stable.

Admittedly, a retro theatre would have a certain charm and could attract dedicated film fans. However, this audience is relatively small, and classic films are easily available online. The luxury theatre could still hold occasional classic movie nights to satisfy them.

Overall, a luxury theatre would attract more customers and give the business a stronger future.`,
  },
  'ws-061': {
    choice: 0,
    text: `For this year's festival, I would choose to celebrate the city's historical heritage (Option A).

The most compelling reason is that heritage gives the festival a unique identity. Many cities host contemporary music and art events, but only our city can showcase its own traditional music, dances, food and crafts. Tourists are increasingly looking for authentic cultural experiences, and a heritage festival would give them a memorable reason to visit.

In addition, a heritage theme would bring generations together. Grandparents could share traditions with grandchildren, and local craftspeople and cultural groups would have the chance to pass on skills that might otherwise disappear. This sense of shared history would strengthen community pride and connection.

To be fair, the modern art and music scene reflects the city's current energy and would appeal to younger audiences. However, the two need not be exclusive; contemporary artists could be invited to reinterpret traditional music or crafts, connecting the past and present.

For these reasons, I believe a heritage theme would create the most meaningful and distinctive festival for both residents and tourists.`,
  },
  'ws-077': {
    choice: 1,
    text: `In my opinion, the city should install sculptures and art pieces throughout the city (Option B).

The main advantage of this approach is accessibility. A single large mural, however impressive, would benefit mainly the people who live or work near it. Spreading art pieces across different neighbourhoods would bring culture to many more residents, including those in areas that rarely receive public investment.

Furthermore, a diverse collection would offer a richer experience. Different artists could contribute works in various styles and materials, reflecting the many cultures and communities that make up our city. Residents and visitors could even follow a self-guided art walk, encouraging them to explore parts of the city they might otherwise never visit, which would also benefit local businesses.

Admittedly, a large mural in a prominent location could become an iconic landmark. Nonetheless, murals can fade or be damaged by weather over time, whereas well-made sculptures can last for decades with minimal maintenance.

All in all, art installed throughout the city would reach more people and create a more inclusive public art experience.`,
  },
  'ws-091': {
    choice: 1,
    text: `I believe the arts centre should use the grant to buy new equipment for members to borrow (Option B).

The most compelling reason is that equipment is often the biggest obstacle for young artists. Good microphones, amplifiers, cameras and lighting are extremely expensive, and many talented young people simply cannot afford them. Allowing members to borrow this equipment for free would enable them to record music, make films and develop their skills in ways that are currently impossible.

Moreover, equipment can be used far beyond the walls of the centre. Members could take cameras to film outdoors, bring amplifiers to local performances or record music at home, so the benefits would extend throughout the community. A larger studio, by contrast, would help only those who are able to come to the centre.

To be fair, a bigger studio would provide more room for rehearsals and small performances. However, as some board members have pointed out, the centre already has enough space, and renting a larger studio would create an ongoing expense rather than a lasting asset.

For these reasons, new equipment would give young artists the greatest opportunity to grow.`,
  },
  'ws-101': {
    choice: 0,
    text: `In my view, the gallery should allow visitors to take photos without flash (Option A).

The most persuasive argument is the free publicity that photography would provide. When visitors share pictures of artworks on social media, they effectively recommend the gallery to hundreds of friends and followers. This kind of word-of-mouth promotion is especially valuable for attracting younger visitors, who often discover places to visit through photos online.

Moreover, a photography ban is increasingly out of step with visitors' expectations. Many leading museums around the world now permit non-flash photography, recognizing that people enjoy capturing pieces that move them and looking at them again later. Allowing photos would make our gallery feel more welcoming and modern.

I understand the concern that people taking pictures may block others' views. However, the gallery could post polite signs asking visitors to be considerate and keep photos brief, and staff could intervene in crowded rooms. Certain sensitive or loaned works could still be marked as no-photo exceptions.

For these reasons, allowing non-flash photography would benefit both visitors and the gallery itself.`,
  },
  'ws-110': {
    choice: 0,
    text: `I would prefer the library to show classic films at its Friday movie nights (Option A).

The main reason is that classic films offer an experience that is difficult to find elsewhere. Recent releases can be watched on streaming services or at commercial cinemas, but many celebrated films from past decades have rarely been shown on a big screen since their original release. A free screening would give residents a rare opportunity to see these masterpieces as they were meant to be seen.

Furthermore, classic films suit a library's educational mission. Screenings could be accompanied by short introductions or discussions about the film's history and influence, helping audiences appreciate cinema as an art form. This would make the movie nights more meaningful than simply showing popular entertainment.

Admittedly, recent films might attract larger audiences, especially young people. However, the library could choose classics that appeal to all ages, such as famous comedies and adventure films, and promote them through schools and social media.

For these reasons, classic films would make the library's movie nights more distinctive and enriching.`,
  },
  'ws-118': {
    choice: 1,
    text: `In my opinion, the festival should hire several local bands and musicians (Option B).

The most compelling reason is that it would support our town's own artists. Local musicians rarely have the opportunity to perform for large audiences, and the festival could give them valuable exposure and income. Spending most of the budget on a single famous headliner would send that money out of town, while our own talent is overlooked.

Furthermore, several bands would offer much greater variety. Instead of one long performance in a single style, the festival could feature rock, folk, jazz and other genres throughout the day, appealing to residents of all ages and tastes. A diverse line-up would keep audiences engaged from start to finish.

It is true that a well-known headliner would attract visitors from other cities. However, relying on one performer is risky; if the artist cancels or the weather is poor, the entire budget is lost. A strong line-up of local acts would also give the festival a distinctive community character that visitors may find appealing.

For these reasons, investing in local musicians is the better choice for our festival.`,
  },
  'ws-126': {
    choice: 0,
    text: `I would vote for turning the empty room into a pottery studio (Option A).

The main reason is that a pottery studio would offer something that is genuinely difficult to access elsewhere. Pottery wheels and kilns are expensive, bulky and require special ventilation, so very few people can practise pottery at home. By contrast, many residents already own instruments or can practise music at home or at nearby music schools.

Furthermore, pottery would appeal to a wide range of people. Children, adults and seniors can all enjoy shaping clay, and it requires no previous experience. Working with one's hands is also known to be relaxing and therapeutic, offering a welcome break from screens and daily stress. Classes would create a friendly, social atmosphere in which neighbours could meet and learn together.

Granted, a music room would also be valuable, especially for young musicians. However, soundproofing a room is costly, and the noise from drums might still disturb other activities in the community centre.

For these reasons, a pottery studio would make the best use of this space for our community.`,
  },
  'ws-133': {
    choice: 1,
    text: `In my view, the new soccer league should be casual and focused on fun and exercise (Option B).

The main reason is that a casual league would welcome far more residents. Many adults would love to play soccer but feel discouraged by the idea of competitive matches, standings and a championship, particularly if they have not played since childhood. Without the pressure of winning, beginners and experienced players alike could enjoy the game and stay active.

Moreover, mixing teams each week would help participants meet new people. In a competitive league, players usually stay with the same team, often made up of friends who already know one another. Rotating teams would encourage new friendships and build a stronger sense of community among residents.

A further benefit is safety. Competitive matches tend to be more aggressive, which can lead to injuries, and adults who must go to work the next day can hardly afford to be hurt playing recreational sports.

Of course, some players enjoy competition. However, competitive leagues are already available in our region, whereas there are few options for casual players.

For these reasons, a casual league would best serve our community.`,
  },
  'ws-140': {
    choice: 1,
    text: `I believe the main hall should host rotating exhibits that change every three months (Option B).

The decisive advantage of rotating exhibits is that they give visitors a reason to return. Once residents have seen a permanent exhibit, most have little reason to come back for years. New exhibits every season, by contrast, would encourage repeat visits, increase membership sales and keep the museum lively and relevant within the community.

Furthermore, rotating exhibits allow the museum to explore a wider variety of topics. Over a few years, it could cover the region's Indigenous history, immigration, local industries, sports and much more, attracting different audiences each time. The museum could also collaborate with community groups and other institutions, borrowing artifacts that it does not own.

Admittedly, a carefully designed permanent exhibit would provide a comprehensive overview of the region's history. However, a smaller permanent display could still be kept in another part of the museum, while the main hall offers fresh content.

For these reasons, rotating exhibits would make the museum more engaging and help it attract visitors throughout the year.`,
  },
  'ws-147': {
    choice: 0,
    text: `In my opinion, the club should organize monthly photo walks (Option A).

The most important reason is that photography is learned best through practice. Members can read about camera settings and lighting at any time, but taking pictures in real situations, with changing light, moving subjects and unexpected opportunities, is what truly develops their skills. Walking together, members could also share tips on the spot and learn from one another's approaches.

Moreover, photo walks would strengthen the club's sense of community. Exploring different neighbourhoods, parks and events together is enjoyable and social, and it would encourage members to discover parts of the city they might never have visited. These outings would also produce a rich collection of photographs that the club could exhibit or share online.

To be fair, indoor workshops would offer structured instruction on technical topics. However, a great deal of excellent tutorial material is freely available online, and experienced members could informally share their knowledge during walks.

For these reasons, monthly photo walks would provide the greatest benefit and enjoyment for club members.`,
  },
  'ws-150': {
    choice: 0,
    text: `For next season, I believe the theatre should stage a well-known musical (Option A).

The main reason is financial stability. Community theatres depend heavily on ticket sales to cover costs such as hall rental, costumes and sets. A popular musical with familiar songs would attract large audiences, including people who rarely attend live theatre, and the profits could fund future productions, possibly including original works.

In addition, a well-known musical would help the group grow. Musicals require singers, dancers, musicians and backstage volunteers, so many community members would have the chance to participate. A successful, high-profile production would also attract new members and supporters for years to come.

Admittedly, an original play would support local talent and offer something fresh. However, original works are risky, since audiences are often reluctant to buy tickets for an unknown story. The theatre could instead hold a staged reading of the local writer's play during the season, giving it exposure without risking the main production.

For these reasons, a well-known musical is the wiser choice for our theatre.`,
  },
  'ws-171': {
    choice: 0,
    text: `I would vote for installing a modern light sculpture in the main square (Option A).

The most compelling reason is that a light sculpture would bring the square to life, especially in the evenings. At present, the square is quiet after dark, and few people choose to spend time there. A sculpture that changes colour at night would attract residents and visitors, become a popular spot for photos and encourage people to visit nearby restaurants and shops.

In addition, a modern artwork would reflect the city's present and future. It would present our city as creative and forward-looking, which could help attract tourists, young professionals and new businesses. Photos shared on social media would also provide free promotion for the city.

Admittedly, a bronze monument would honour the city's founders and history. However, local history can be celebrated in other meaningful ways, such as through museums, plaques and heritage tours. Moreover, traditional monuments often receive little attention once they have been installed.

For these reasons, a light sculpture would make the main square more vibrant and appealing for everyone.`,
  },

  // ---------- Money & Shopping ----------
  'ws-007': {
    choice: 0,
    text: `In my opinion, the business should focus its campaign on social media advertising (Option A).

The main advantage of social media is precision. Platforms like Facebook and Instagram allow advertisers to target people by age, location and interests, so the budget is spent on reaching likely customers rather than everyone who happens to drive past a billboard. Moreover, results can be measured in real time; if an ad is not working, the team can adjust it within hours.

Equally important is cost-effectiveness. A single television commercial can cost tens of thousands of dollars to produce and broadcast, whereas a social media campaign can begin with a modest budget and expand gradually as it proves successful. For a business seeking to increase both awareness and sales, this flexibility is invaluable.

Granted, traditional advertising reaches a wider and more established audience. However, television viewership is steadily declining, especially among younger people, who represent the company's future customers. Social media also allows customers to share ads with friends, multiplying their reach at no extra cost.

For these reasons, I believe social media advertising offers the best return on investment.`,
  },
  'ws-011': {
    choice: 0,
    text: `I would recommend switching to eco-friendly packaging made from recycled materials (Option A).

The most compelling reason is the growing number of environmentally conscious consumers. Shoppers are increasingly aware of the damage caused by excessive packaging, and many actively choose brands that demonstrate environmental responsibility. Sustainable packaging would therefore attract a large and expanding group of customers, which is precisely the aim of the redesign.

Furthermore, eco-friendly packaging can reduce costs and protect the company's reputation. Recycled materials are often less expensive than premium finishes, and simpler designs use less material overall. As governments introduce stricter regulations on plastic and packaging waste, the company would also be ahead of new rules rather than forced to adapt later.

Granted, luxurious packaging could appeal to high-end customers who value appearance. However, this market is relatively small, and elaborate packaging is usually thrown away immediately. Eco-friendly packaging can still look attractive and modern with thoughtful design.

For these reasons, I am convinced that eco-friendly packaging would appeal to more customers and strengthen the brand in the long term.`,
  },
  'ws-015': {
    choice: 1,
    text: `In my view, the company should introduce an affordable, mass-market product (Option B).

The primary reason is the size of the potential market. A product designed for a broad audience can be sold to millions of customers, generating high sales volume and steady revenue. Luxury products, by contrast, depend on a small group of affluent buyers, who are often loyal to established premium brands and difficult to win over.

Moreover, an affordable product is more resilient during economic downturns. When the economy slows, consumers cut back on luxuries first, but they continue to buy reasonably priced products that meet their everyday needs. A mass-market product would therefore provide the company with more stable income over time.

Admittedly, luxury products offer higher profit margins on each item sold. Nevertheless, high-end products require expensive materials, marketing and exclusive retail locations, which reduce those margins considerably. A successful mass-market launch could also build brand recognition that would support a premium line in the future.

For these reasons, I believe an affordable product is the safer and more profitable choice.`,
  },
  'ws-036': {
    choice: 1,
    text: `I would recommend creating a boutique-style store with personalized customer service (Option B).

The main reason is that a physical store must offer something that online shopping cannot. Tech-savvy shoppers can already buy almost anything from their phones without leaving home, so a high-tech store would essentially replicate the online experience. A boutique, by contrast, provides personal advice, unique products and a welcoming atmosphere, which give customers a genuine reason to visit.

Furthermore, personal service builds loyalty. When staff remember regular customers' preferences, recommend suitable products and take time to help, shoppers feel valued and are likely to return and recommend the store to friends. Such relationships are far more difficult to develop through self-checkout machines and screens.

Admittedly, interactive displays and self-checkout stations can make shopping faster and appeal to younger customers. However, the store could include a few practical technologies, such as mobile payment, without sacrificing its personal character.

For these reasons, I am convinced that a boutique-style store would attract more loyal customers and drive stronger sales.`,
  },
  'ws-042': {
    choice: 1,
    text: `In my view, the company should develop a simple, eco-friendly product for everyday use (Option B).

The decisive factor is market size and longevity. Everyday products are bought repeatedly by people of all ages and income levels, which creates consistent long-term demand. High-tech gadgets, by contrast, target a narrower group of young professionals and often become outdated within a year or two, forcing the company to invest constantly in new versions.

Moreover, sustainability is no longer a niche concern. A growing number of consumers actively seek products that reduce waste and environmental harm, and they are often willing to switch brands to find them. An eco-friendly product would therefore position the company in a rapidly expanding market while building a positive reputation.

Admittedly, a cutting-edge gadget could generate excitement and media attention. However, the technology market is fiercely competitive and dominated by large companies with enormous research budgets. A practical, sustainable product would face less competition and carry far lower development risk.

For these reasons, I believe the eco-friendly product offers the stronger and more sustainable opportunity.`,
  },
  'ws-052': {
    choice: 0,
    text: `In my opinion, the company should implement a points-based loyalty system (Option A).

The main advantage of a points system is that it rewards every purchase. Each time customers shop, they see their points accumulate, which creates a sense of progress and encourages them to return rather than shop elsewhere. This continuous motivation is precisely what increases repeat business.

Furthermore, a points program is inclusive and easy to understand. All customers, whether they spend a little or a lot, can participate and benefit. A membership program, on the other hand, may appeal mainly to frequent, high-spending shoppers, especially if it requires a fee, which could leave occasional customers feeling excluded.

A points system also gives the company valuable information about shopping habits, which can be used to offer personalized rewards and promotions.

Admittedly, exclusive discounts, early access to sales and special events can make members feel special. However, these perks could easily be added as bonus rewards for customers who reach higher point levels.

Overall, a points-based system would engage the widest range of customers and build lasting loyalty.`,
  },
  'ws-060': {
    choice: 0,
    text: `In my view, the company should open its new store in a major shopping mall (Option A).

The most compelling reason is the high and reliable foot traffic. Thousands of shoppers visit large malls every day, many without a specific destination in mind, so a new store would benefit from customers who simply walk past and decide to look inside. Building this kind of visibility in a new neighbourhood could take years and an expensive marketing campaign.

Moreover, malls offer practical advantages that support steady sales throughout the year. Ample parking, public transit connections and indoor shopping protected from rain and snow attract customers in all seasons. The presence of well-known stores nearby also gives shoppers confidence and keeps them in the area longer.

Admittedly, a trendy neighbourhood could attract a younger, fashion-forward clientele and give the brand a stylish image. However, up-and-coming areas are unpredictable; some flourish, while others never develop as expected, leaving stores with few customers and high rent.

For these reasons, I believe a mall location offers greater stability and a stronger return on investment.`,
  },
  'ws-082': {
    choice: 0,
    text: `I would recommend adopting a minimalist design with clear, open spaces (Option A).

The most important advantage is ease of navigation. Many shoppers today are short on time and want to find what they need quickly. Wide aisles, clear signs and logically arranged sections allow customers to move through the store effortlessly, which reduces frustration and makes them more likely to return.

Furthermore, an open layout is more accessible and comfortable. Customers with strollers, wheelchairs or shopping carts can move freely, and the store feels less crowded during busy periods. A clean, uncluttered environment also allows key products to stand out, so featured items attract more attention than they would among crowded displays.

Granted, a boutique-style layout with more products on display could encourage browsing and impulse purchases. However, too many items in a small space can easily overwhelm shoppers, causing them to leave without buying anything. The minimalist design could still include attractive displays of new or seasonal items near the entrance.

For these reasons, I believe a minimalist layout would create a more pleasant shopping experience and ultimately increase sales.`,
  },
  'ws-084': {
    choice: 0,
    text: `In my opinion, the company should rebrand with a modern, sleek design and a strong digital presence (Option A).

The main reason is that the company's stated goal is to reach a broader audience. Its loyal customers already know and trust the brand, so emphasizing its history would mainly speak to people who are already buying its products. To grow, the company must attract younger consumers, who discover and research brands primarily through websites, social media and online reviews.

Furthermore, a dated image can quietly undermine a company's reputation. When a brand looks old-fashioned, younger consumers may assume its products are outdated as well, even if they are excellent. A modern design would signal that the company is innovative and responsive to changing needs, making it more competitive.

Granted, heritage is a valuable asset. However, a rebrand does not have to abandon it entirely; the company could mention its long history in a fresh, modern way, such as "trusted since 1965", combining credibility with innovation.

For these reasons, a modern, digital-focused rebrand would best secure the company's future.`,
  },
  'ws-093': {
    choice: 0,
    text: `I believe the co-op should raise the annual membership fee and keep product prices the same (Option A).

The main reason is that this plan would keep the store competitive. Many members, and even more non-members, compare prices with large supermarkets. A 5% increase on every product would make the co-op noticeably more expensive, and occasional shoppers might stop coming altogether, reducing the income the co-op needs. Stable prices, on the other hand, would protect its reputation for fair value.

Moreover, a higher fee spreads the cost fairly among the people who benefit most from the co-op. An extra thirty dollars a year amounts to less than three dollars a month, which is modest compared with what a regular shopper would pay through a 5% markup on weekly groceries. For members who shop frequently, the fee increase would actually be the cheaper option.

Admittedly, a higher fee might discourage some new members from joining. To address this, the co-op could offer a reduced fee for students and low-income households.

For these reasons, raising the membership fee is the fairer and more sustainable solution.`,
  },
  'ws-103': {
    choice: 1,
    text: `In my view, the company should choose the plan with a higher premium and a low deductible (Option B).

The most important reason is protection when an accident occurs. A $1,000 deductible may not seem significant until a driver actually needs to make a claim, at which point it can be a serious financial burden, particularly for younger employees or those with families. With a $250 deductible, an accident would be far less stressful, and employees would be able to repair their vehicles quickly and return to work.

Moreover, predictable monthly costs make budgeting easier. Employees would know exactly what they pay each month, rather than facing a large and unexpected expense at the worst possible time. For many people, peace of mind is worth a slightly higher premium.

Admittedly, the low-premium plan would save money each month, which might appeal to careful drivers who rarely make claims. However, even the most careful drivers can be involved in accidents caused by others or by icy winter roads.

For these reasons, I believe the low-deductible plan offers better protection and security for all employees.`,
  },
  'ws-112': {
    choice: 0,
    text: `In my opinion, the bank should offer a flat monthly fee with unlimited transactions (Option A).

The main advantage of a flat fee is predictability. Customers would know exactly what they pay each month, regardless of how often they use their accounts. With a per-transaction charge, costs could rise unexpectedly; a family that makes forty debit purchases and bill payments in a month would pay $40, far more than the $15 flat fee.

Furthermore, per-transaction fees discourage people from managing their money sensibly. Customers might avoid transferring money to savings or paying bills separately simply to save a dollar, and some might switch to cash, which is less secure and harder to track. Unlimited transactions allow customers to use their accounts freely and conveniently.

Admittedly, customers who make very few transactions would pay less under the second plan. However, most people today rely heavily on debit cards and online payments, so the flat fee would be more economical for the majority.

For these reasons, a flat monthly fee is the fairer and more practical option for most customers.`,
  },
  'ws-120': {
    choice: 0,
    text: `I believe the store should continue offering cash refunds within 30 days (Option A).

The most compelling reason is that customers value flexibility with their own money. When an item does not fit or turns out to be faulty, shoppers want their money back so they can spend it wherever they choose. Store credit forces them to return to the same store, even if it does not sell what they need, and credit notes are easily forgotten or lost.

Furthermore, a generous cash refund policy builds trust. Customers are more willing to try new styles or buy gifts when they know they can get their money back if things do not work out. This confidence encourages more purchases and keeps customers loyal, which may well outweigh the losses the store hopes to avoid.

Admittedly, a 60-day return period would give customers more time to decide. However, 30 days is ample for most people to try on clothing and decide whether to keep it, so the extra time would offer little real benefit.

For these reasons, cash refunds are the fairer and more customer-friendly policy.`,
  },
  'ws-128': {
    choice: 0,
    text: `In my view, the supermarket should offer everyday low prices (Option A).

The main advantage is simplicity and fairness. With steady low prices, every shopper pays the same reasonable amount, whenever they shop. Weekly sales, by contrast, mainly reward customers who have the time to study flyers, compare deals and adjust their shopping around promotions. Busy parents, seniors and those who cannot easily travel to the store when sales occur often end up paying the higher regular prices.

Moreover, stable prices make budgeting easier. Families on tight budgets need to know how much their groceries will cost each week. Prices that rise and fall with promotions make planning difficult and can encourage people to buy products they do not need simply because they are on sale, which often leads to food waste.

Admittedly, large discounts can be exciting and allow shoppers to save significantly on certain items. However, these savings are usually offset by higher prices on everything else, so the overall benefit is often smaller than it appears.

For these reasons, everyday low prices would be the most honest and convenient option for shoppers.`,
  },
  'ws-135': {
    choice: 0,
    text: `I would prefer the pharmacy to offer weekly discounts to members (Option A).

The main reason is that discounts provide immediate, tangible savings. Customers can see the reduced price at the till and benefit straight away, rather than waiting months to collect enough points for a reward. For people buying medication or everyday essentials on a limited budget, saving money today is far more valuable than a future reward.

Furthermore, weekly discounts are simpler to understand. Points programs often have complicated rules, expiry dates and conversion rates, and many customers never redeem their points at all. With discounts, there is nothing to calculate or track; members simply enjoy lower prices.

Admittedly, a points program could encourage customers to shop more regularly in order to reach larger rewards. However, a pharmacy is not a place where people should be encouraged to buy more than they need. Weekly discounts on selected products would still give customers a good reason to return.

For these reasons, weekly discounts would offer members clearer and more immediate benefits.`,
  },
  'ws-142': {
    choice: 1,
    text: `In my opinion, the online grocery store should charge a fee for each delivery (Option B).

The main reason is that a per-delivery fee is fairer for occasional customers. Many people use grocery delivery only from time to time, for instance when they are ill, during a snowstorm or after an especially busy week. For these customers, a $12 monthly membership would be a waste of money, as they might order only once or twice. Paying $5 per delivery means that they pay only for what they actually use.

Moreover, a per-delivery fee requires no long-term commitment. Customers would not need to remember to cancel a subscription or worry about being charged for months in which they do not order. This flexibility would also make it easier for new customers to try the service.

Admittedly, a membership would save money for households that order groceries every week. However, such frequent users represent only a part of the customer base, and the store could offer them a discount for larger orders.

For these reasons, a per-delivery fee is the simpler and more flexible option for most customers.`,
  },
  'ws-161': {
    choice: 0,
    text: `I believe the bank should keep its local branches open (Option A).

The main reason is that many customers still rely on in-person service. Seniors, newcomers and people with limited digital skills often find mobile apps confusing, and some do not own a smartphone at all. Closing branches would leave these customers without the help they need to manage their finances, which could force them to depend on others or travel long distances to another branch.

Furthermore, branches are essential for small businesses. Business owners frequently need to deposit cash, discuss loans or resolve complicated issues that cannot be handled easily online. A local branch where staff understand the community and its businesses provides a level of service that an app simply cannot replace.

Admittedly, many customers now prefer online banking, and improving the app is important. However, the bank could continue investing in digital services gradually, perhaps by reducing branch hours rather than closing branches entirely.

For these reasons, keeping local branches open would ensure that every customer can continue to access the bank's services.`,
  },
  'ws-162': {
    choice: 1,
    text: `In my opinion, the supermarket should keep more cashier-staffed checkouts (Option B).

The main reason is customer experience. Self-checkout machines frequently malfunction, with messages such as "unexpected item in bagging area" forcing customers to wait for a staff member anyway. Scanning a full cart of groceries, weighing produce and bagging items oneself is tiring, especially for seniors, parents with young children and people with disabilities.

Furthermore, cashiers provide a personal touch. A friendly conversation at the checkout can brighten someone's day, particularly for elderly shoppers who live alone. Cashiers can also answer questions, check prices and notice problems such as damaged products, which machines cannot do.

Granted, self-checkouts may reduce waiting times for customers buying only a few items. The supermarket could therefore install a small number of them for quick purchases, while keeping most lanes staffed. This balance would satisfy both groups of customers.

Moreover, keeping cashiers would protect local jobs, which matters to a neighbourhood store.

For these reasons, I believe more cashier-staffed checkouts would better serve the community.`,
  },
  'ws-166': {
    choice: 1,
    text: `In my view, the mall should open at noon and stay open until 10 p.m. (Option B).

The main reason is that most people shop after work. Many residents work during the day and can only visit the mall in the evening. If the mall closed at 6 p.m., they would have almost no opportunity to shop on weekdays, which would push them towards online shopping or competing stores. Staying open until 10 p.m. would allow them to shop, eat and see a movie after work.

Moreover, evenings are when malls are busiest and most profitable. Restaurants, cinemas and entertainment venues depend heavily on evening customers, and closing early would significantly reduce their income. Mornings, by contrast, are usually quiet, so opening at noon would reduce costs without losing many shoppers.

Admittedly, opening earlier would suit seniors and parents with young children who prefer to shop in the morning. However, the mall could open selected areas, such as the pharmacy or grocery store, earlier for these customers.

For these reasons, later opening hours would better serve shoppers and businesses alike.`,
  },

  // ---------- Travel & Transport ----------
  'ws-016': {
    choice: 0,
    text: `In my opinion, the tourism campaign should highlight the city's historical landmarks and cultural heritage (Option A).

The main reason is distinctiveness. Many cities offer modern attractions, nightlife and entertainment, so promoting these features would make our city appear much like any other destination. Its history and heritage, on the other hand, are unique, and they give tourists a compelling reason to choose our city over competing ones.

Moreover, heritage tourism appeals to a broad and valuable audience. Families, retirees and international travellers are often keen to learn about local history, and they tend to stay longer and spend more on hotels, guided tours, museums and restaurants. Cultural tourism is also less seasonal than nightlife, attracting visitors throughout the year.

Granted, highlighting modern attractions could draw younger tourists looking for excitement. However, many heritage experiences can also appeal to younger visitors, such as evening walking tours, food markets in historic districts and cultural festivals.

For these reasons, I believe a campaign focused on heritage would make our city stand out and attract visitors over the long term.`,
  },
  'ws-023': {
    choice: 0,
    text: `In my view, the city council should expand the subway system (Option A).

The main reason is capacity. A single subway line can carry tens of thousands of passengers an hour, far more than any network of bike lanes. If the goal is to reduce traffic congestion significantly, the city needs a solution that can move large numbers of commuters quickly and reliably, and only a subway can achieve this.

Moreover, a subway serves residents in all seasons and conditions. In our climate, cycling is unpleasant or even dangerous for much of the winter, so bike lanes would see little use for several months a year. Subways also serve people of all ages and abilities, including seniors and those who cannot cycle long distances.

Admittedly, bike lanes are cheaper, faster to build and encourage healthy, eco-friendly travel. However, they are a complement to public transit rather than a replacement for it. The city could build bike lanes connecting to new stations, combining both approaches over time.

For these reasons, I believe expanding the subway is the most effective long-term investment.`,
  },
  'ws-028': {
    choice: 1,
    text: `I would recommend that the hotel adopt a rustic, nature-inspired design with eco-friendly features (Option B).

The decisive reason is differentiation. Luxurious, modern hotels with high-tech amenities are everywhere, and competing with established international chains for business travellers would be difficult and expensive. A peaceful, nature-inspired retreat would give the hotel a unique identity that sets it apart from its competitors.

Moreover, demand for relaxing and sustainable travel is growing. Many tourists now seek an escape from busy city life and screens, and they are increasingly choosing accommodations that respect the environment. Eco-friendly features, such as energy-efficient heating and locally sourced materials, would attract these guests while also reducing the hotel's operating costs.

Granted, business travellers and affluent guests can be a profitable market. However, business travel has declined since many meetings moved online, making this market less reliable than it once was.

For these reasons, a rustic, nature-inspired theme would help the hotel attract loyal guests and stand out in a crowded market.`,
  },
  'ws-049': {
    choice: 1,
    text: `In my opinion, the city should upgrade its public transportation system (Option B).

The main reason is that expanding roads rarely solves congestion for long. Experience in many cities has shown that new and wider roads quickly attract more cars, and within a few years, traffic is as heavy as before. Improving public transit, by contrast, reduces the number of vehicles on the road and offers a lasting solution as the city continues to grow.

Moreover, better public transit would improve quality of life for a wider range of residents. Students, seniors and people who cannot afford a car depend on buses and trains to reach work, school and medical appointments. Frequent, reliable service would also reduce pollution and help the city meet its environmental goals.

Admittedly, roads need to be maintained, and repairs to damaged streets are certainly necessary. However, basic repairs can be carried out through the regular maintenance budget, while major new funding should support the transportation system of the future.

For these reasons, I believe upgrading public transit is the wiser investment for a growing city.`,
  },
  'ws-058': {
    choice: 0,
    text: `In my view, the company should encourage video conferencing and remote meetings (Option A).

The most compelling reason is cost and time savings, which is precisely the aim of the new policy. Business trips involve flights, hotels, meals and, above all, many hours of employees' time spent travelling rather than working. A one-hour meeting in another city can easily consume two full days. Video calls allow the same discussion to take place without these costs.

Furthermore, reducing travel benefits employees' well-being. Frequent trips disrupt family life, cause fatigue and leave employees with a backlog of work when they return. Fewer trips would allow staff to maintain a healthier work-life balance. Cutting travel would also significantly reduce the company's carbon footprint.

Admittedly, in-person meetings can build stronger relationships, especially with new clients. The company could therefore reserve travel for situations in which personal contact is truly essential, such as signing major contracts or meeting partners for the first time.

For these reasons, encouraging video conferencing is the smarter and more efficient policy.`,
  },
  'ws-070': {
    choice: 1,
    text: `I would recommend developing new walking and biking trails around the city (Option B).

The main advantage of trails is that they offer a unique and memorable experience. Visitors can explore the city at their own pace, discovering parks, waterfronts and neighbourhoods that they would never see from a tour bus. In an age when most information is available online, a visitor centre would offer little that tourists could not find on their phones.

Moreover, trails benefit residents as well as tourists. Local people would use them every day for exercise, commuting and leisure, so the investment would improve quality of life throughout the year, not only during the tourist season. Trails also encourage healthy, environmentally friendly travel, reducing traffic in the city centre.

Admittedly, a visitor centre with interactive exhibits and information desks could help tourists plan their stay. However, signs and maps along the trails, along with a simple website, could provide much of the same information at a fraction of the cost.

For these reasons, walking and biking trails would provide the greatest benefit for both tourists and residents.`,
  },
  'ws-080': {
    choice: 1,
    text: `In my opinion, the city should improve public transportation options (Option B).

The main reason is that people need a realistic alternative before they can leave their cars at home. If buses are infrequent and slow, residents have no choice but to drive, regardless of any charges. Improving public transit would give commuters a convenient option, encouraging them to change their habits voluntarily.

Furthermore, congestion charges would unfairly burden certain residents. Workers who travel at unusual hours, people with disabilities and small business owners who must make deliveries may have no alternative to driving. Charging them a fee would increase their costs without solving the underlying problem of inadequate transit.

Admittedly, congestion charges can quickly reduce traffic in busy areas, and they have worked in some large cities. However, those cities already had extensive public transportation networks. Without similar systems in place, a charge would simply penalize residents.

For these reasons, investing in public transportation is the fairer and more effective way to reduce congestion in our city.`,
  },
  'ws-095': {
    choice: 0,
    text: `In my view, the hotel should offer a free hot breakfast every morning (Option A).

The main reason is that breakfast would benefit nearly every guest. Business travellers, families and tourists all need to eat in the morning, and a free hot breakfast saves them time and money. An airport shuttle, by contrast, would only be useful on arrival and departure days, and only for those who do not have a car or prefer other options.

Moreover, breakfast creates a positive impression that influences reviews and repeat bookings. Guests often mention breakfast in online reviews, and a convenient, quality meal can make the difference between a good stay and a great one. For families with children, it is especially valuable, as finding an affordable place to eat each morning can be a challenge.

Admittedly, a shuttle would be convenient for business travellers. However, since the hotel is located downtown, guests can easily reach the airport by taxi, ride-sharing services or public transit.

For these reasons, I believe a free hot breakfast would attract more guests and improve their overall experience.`,
  },
  'ws-105': {
    choice: 0,
    text: `In my opinion, the city should add new bus routes to reach more neighbourhoods (Option A).

The main reason is fairness. Residents of outer neighbourhoods currently have no bus service at all, which means that anyone without a car, such as students, seniors and low-income families, struggles to reach jobs, schools and medical appointments. Providing basic access for these residents is a more urgent need than shortening wait times for those who already have service.

Furthermore, new routes would encourage more people to use public transit. Many residents in outer areas are forced to drive simply because there is no alternative. Once a reliable bus route is available, some would switch to transit, reducing traffic and pollution across the city.

Granted, more frequent buses on existing routes would make commuting more convenient. However, a twenty-minute wait, while frustrating, is manageable, especially with real-time arrival apps. Having no service at all is a far greater hardship.

For these reasons, I believe expanding coverage to new neighbourhoods would do more to improve transportation for all residents.`,
  },
  'ws-114': {
    choice: 0,
    text: `In my view, the city should keep a flat fare for every trip (Option A).

The main reason is simplicity. With a flat fare, every rider knows exactly how much each trip will cost. Distance-based fares would require passengers to understand zones or calculate costs depending on where they are going, which could be confusing, especially for tourists, newcomers and occasional riders.

Furthermore, distance-based fares would unfairly burden residents of the suburbs. Many people live far from downtown because housing there is more affordable, and they often have lower incomes. Raising their fares would make commuting more expensive for those who can least afford it and might encourage them to drive instead, increasing traffic and pollution.

Admittedly, it may seem fairer for people taking short trips to pay less. However, public transit is a public service, and a flat fare spreads costs evenly so that everyone can access the city's jobs and services equally.

For these reasons, I believe a flat fare remains the simpler and fairer option.`,
  },
  'ws-122': {
    choice: 1,
    text: `In my opinion, the new trains should have more standing room (Option B).

The main reason is capacity during rush hour. This is the city's busiest line, and passengers are frequently left on platforms because trains are too full to board. Removing some seats would allow each train to carry many more people, reducing waiting times and overcrowding. Frustrated commuters who are repeatedly unable to board might otherwise give up and drive.

Furthermore, most trips on a subway line are relatively short. Many passengers ride for only a few stops, so standing is not a significant inconvenience. Open spaces also make it easier for people with strollers, wheelchairs, bicycles or luggage to get on and off quickly, which helps trains keep to schedule.

Admittedly, seats are important for seniors, pregnant women and people with disabilities. The trains could therefore keep clearly marked priority seats near the doors, while creating more standing room in the rest of each car.

For these reasons, more standing room would allow the busiest line to serve more passengers efficiently.`,
  },
  'ws-130': {
    choice: 1,
    text: `In my view, the hotel should offer a credit to guests who skip daily cleaning (Option B).

The main reason is environmental. Cleaning every room every day uses enormous amounts of water, energy and chemicals, particularly for washing towels and sheets that have been used only once. Most guests do not change their sheets daily at home, and offering cleaning on request would significantly reduce the hotel's environmental footprint.

Moreover, the policy gives guests a choice. Those who want daily housekeeping can still request it, while those who prefer privacy can avoid having staff enter their room every day. The $10 credit would reward environmentally conscious guests and could be enjoyed at the hotel restaurant, which would also bring business to the hotel.

Admittedly, some guests consider daily cleaning an essential part of a good hotel stay. However, since housekeeping would remain available on request, these guests would not lose anything; they would simply need to ask.

For these reasons, offering a credit to guests who skip daily cleaning is a sensible policy that benefits guests, the hotel and the environment.`,
  },
  'ws-137': {
    choice: 1,
    text: `In my opinion, the city should install real-time arrival screens at more bus stops (Option B).

The main reason is that screens would benefit a much larger number of passengers. Heated shelters are expensive, so only a few of the busiest stops could receive them. Screens, by contrast, could be installed at many more stops across the city, helping passengers in every neighbourhood.

Moreover, real-time information would reduce the time people spend waiting in the cold. When passengers know exactly when the next bus will arrive, they can wait indoors, in a nearby shop or café, and leave just in time. They can also decide whether to take another route if a bus is delayed. This would make public transit more reliable and convenient throughout the year, not only in winter.

Granted, heated shelters would provide comfort during extreme cold. However, they would protect only a limited number of passengers, and the heat often escapes through open sides.

For these reasons, real-time screens would improve the experience of far more transit users.`,
  },
  'ws-144': {
    choice: 1,
    text: `In my view, the route should remain a local service (Option B).

The main reason is accessibility. Many seniors, people with disabilities and parents with young children depend on buses that stop every few blocks. If the route became an express service, these passengers might have to walk long distances to the nearest major station, which could be difficult or even dangerous, particularly in winter when sidewalks are icy.

Furthermore, a local service serves the whole community, not only commuters travelling downtown. Residents use the bus to reach grocery stores, medical clinics and schools along the route. An express service would skip these destinations, making everyday errands much more difficult for people who do not have cars.

Granted, an express route would make trips downtown faster, which would benefit commuters. However, the city could add a few express buses during rush hour, while keeping the regular local service throughout the day.

For these reasons, I believe keeping the local service is the fairer choice for all passengers.`,
  },
  'ws-169': {
    choice: 0,
    text: `In my opinion, the street should be turned into a pedestrian-only zone (Option A).

The main reason is that pedestrian zones make downtown areas more attractive and lively. Benches, trees and outdoor café seating would create a pleasant space where residents and visitors could relax, meet friends and enjoy events. Many cities that have created pedestrian streets have seen more people spending time downtown, which has increased business for shops and restaurants.

Furthermore, removing cars would improve safety and air quality. Pedestrians, especially children and seniors, would no longer have to worry about traffic, and the area would be quieter and less polluted. This would make downtown a healthier place to live, work and visit.

I understand that business owners worry about deliveries. However, deliveries could be permitted during early-morning hours, as is done in many other cities. As for traffic on nearby streets, improved public transit and parking at the edges of the zone would help to manage it.

For these reasons, I believe a pedestrian zone would make our downtown more vibrant, safe and welcoming.`,
  },
  'ws-181': {
    choice: 0,
    text: `In my view, the town should build an eco-resort near the lake (Option A).

The main reason is that an eco-resort would attract visitors who stay longer and spend more. Tourists who book cabins typically stay several nights, spending money at local restaurants, shops and gas stations. A heritage centre, by contrast, is usually a short visit of an hour or two, after which tourists often continue to another destination.

Moreover, outdoor tourism is growing rapidly. Many people now seek nature-based experiences such as hiking and kayaking, and our lake and surrounding landscape are our town's greatest natural assets. An eco-resort would make the most of them while respecting the environment, and it would create year-round jobs in hospitality, guiding and maintenance.

Admittedly, a heritage centre would preserve the town's history and Indigenous culture, which is important. However, the resort could also include cultural elements, such as guided walks led by Indigenous guides, and a smaller heritage display could be developed later.

For these reasons, an eco-resort would bring greater economic benefits to our town.`,
  },
};
