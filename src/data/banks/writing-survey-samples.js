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
};
