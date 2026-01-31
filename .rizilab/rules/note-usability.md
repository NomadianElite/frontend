---
description: 
globs: 
alwaysApply: true
---
## What is Usability
Usability is the degree to which a software can be used by specified consumers to achieve quantified objectives with effectiveness, efficiency, and satisfaction in a quantified context of use -- ISO

## Component of Usability
- Learnability = User can easily learn the interface
- Efficiency => like button facebook
- Memorability => user can still remember how to use it even though they are not using it in long time
- Errors => PPl understand when error happened
- Satisfaction => 

## The elements of user experience
- Surface
- Skeleton
- Structure
- Scope
- Strategy

## Heuristics
=> Any approach to problem solving that employs a practical method, not guaranteed to be optimal or rational, but instead sufficient for reaching an immediate goal

10 usability heuristics
1. Visibility of system status
=> The system should always keep users informed about what is going on, through appropriate feedback within reasonable time. Adding animation is one of them such as animation when clicking an button

2. Match between system and the real world
=> The system should speak the users' language, with words, phrases and concepts familiar to the user, rather than system-oriented terms. Follow real-world conventions or thinking, making information appear in a natural and logical order.
=> 

3. User control and freedom
=> Users often choose system functions by mistake and will need a clearly marked "emergency exit" to leave the unwanted state without having to go through an extended dialogue.

4. Consistency and standard
=> Users should not have to wonder whether different words, situations, or actions mean the same thing. Follow platform conventions. 
=> ex. shop online will create like pop up in their page.


5. Error prevention
=> Even better than good error messages is a careful design which revents a problem from occurring in the first place. Either eliminate error conditions or check for them and present users with a confirmation option before they commit to the actien

=> Use autocomplete, make changing suggestion.

6. Recodnition rather than recall
=> Minimize the user's memory load by making objects, actions, and options visible. The user should not have to remember information from one part of the dialogue to another
=> example: typical online store, checkout, online card, see a little thumbnail displaying item, name of item, brand and size.
email also has information about which email already opened or not.


7. Flexibility and efficiency of use
=> Accelerators - unseen by the novice uer - may often speed up the interaction for the expert user such that the system can cater to both inexperienced and experienced users. Allow users to tailor frequent action.
=> example: excel, has some advance feature, but you do not see all the advance feature at full. It is under some dropdown, because it is not commonly used by user.

8. Aesthetic and minimalist design
=> Dialogues should not contain information which is irrelevant or rarely needed. Every extra unit of information in a dialogue competes with the relevant units of information and diminishes their relative visibility
=> example: google, just search bar and 2 buttons. Simple and minimalist and put the detail later.
stripe, a lot spacing, something that really focus on particular action. It only focus on some actions. only tagline, etc.

9. Help users recognize, diagnose and recover from errors
=> Error message should be expressed in plain language (no codes), precisely indicate the problem and constructively suggest a solution.
=> error from chrome, the language is clear. Showing alternative action to do and some suggestion.
mail chimp = the error when password not right is very simple plain language.

10. Help and documentation
=> Event though it is better if the system can be used without documentation, it may be necessary to provide help and documentation. Any such information should be easy to search, focused on the user's task, list concrete steps to be carried out, and not be too large.
=> example: Stripe support page. showing help icon to show additional information for beginner.

## Gestalt Principles
" The whole is something else than the sum of its parts" Kurt Koffka

### Gestalt Principles
- Law of Proximity
=> We precieved item or element as group if they are placed closed each other.
Interface design : in typography, heading and its text neeed to be closed spaced to make user know that it is related each other.


- Law of Similarity
=> We group item by their looks (Similar to each other)
put the same looks + icon placed for the same link.

- Law of Closure
=> our brain tends to close the gap, if we think that the gaps will filling with articular element, it will create a new whole.
example: groups of stripe that create the square look.
three dot before the "see more" link to show that another information that still not displayed

- Law of Continuity
=> our brain to make sense to the shape that we see everyday.
example: financial information, bar chart which help to visualize complex data. We see the whole chart. Easy to show difficult trend in web display

- Law of pragnanz
=> 

- Law of past experience
=> implies that under some circumtances visual stimuli are categorized according to past experience. 

Most of web apps, has similar pattern based on past experience. It shows top bar as navigation bar.

## Affordances and Signifiers
### Affordances
=> A relationship between the properties of an object and the capabilities of the agent (user) that determine just how the object could possibly be used.
Example: person in the wheelchair cannot use stair

### Signifier
Any mark or sound, any perceivable indicator that communicates appropriate behaviour to a person
Example: any computer keyboard, and the key can be pressed. The elevation above the surface help user understand what they can do with certain element.

on the flat design, we can use call to action text to show a button.

## Simplicity and Focus
1. KISS principles

example:
1. too many calls to action
2. Confusing homepage
3. need to remember password
4. session timed out

--- Cognitive barriers increase the cognitive load in our users

--- dont make user think

hierarchy is important to make simplicity works.

--- dont make user remember

Everytime user need to remember, it will increase the cognitive. Login/Sign Up with google, facebook or other account  help reduce time for user to remember.

-- start with simple form then go into detail later.

## Understanding Your Users
1. conducting user research upfront to:
--- understand users mental model
--- understand the relationshp with tech
--- develop empathy
--- keep focus on user need

2. Conduct qualitative method
3. Analyse the result, find the pattern
4. conduct quantitative mapping

Qualitative help explore
Quantitave help validate (some hipotesis that we made)

when (situation) i want to .... so i can (expected outcome)

"Empathy is the most important design tool"

## The usability of Navigation
BBC website has 2 navigation level, global navigation and local navigation (certain topic).

typical navigation pattern:
1. Go into a partial match nav item
2. Found what expected? Yes . Engage with content; No . try another item

-- always provide  a clear way back. In apple if we go to General section, the label General will appear in the top of the current page. And the previous section, appear in the back button. We can also use breadcrumb to have a clear way back.

notes "Organisations often produce web site with content and structure which mirrors the internal concern of the organisation" - nigel bevan

labels in web nav need to be:
1. free of internal jargon
2. concise (shorter)
3. precise - simple to understand on what the navigation mean
4. mutually exclusive - all of the label & piece of navigation, should not contain the same content

## Search Navigation
- Suggest autocomplete
- Giving the nearest true search result (good search in forgiving. ex: "showing result for xxxx... search instead of ...)
- provide close search result and return back to home
- search maybe hidden
- search maybe the main thing in the website
- put clear button
- put magnifier icon
- use result type icon if the search result category is vary
- we can have upfront filtering
- good seach is flexible. ex mens coats, mens coat, men's coats, men coats will get the same result
- dont make user remember.. provide "recent searches" bar.
- redirect common searches. ex: search adidas brand, and result show different item with same brand
- search result should be sorted by relevance & filterable

## Microcopy
- UI is mostly words, use it wisely
- Microcopy derives action
- sometime it puts extra encouragement
- Microcopy has informational function (ex. help action and show text if we hover it). Sometime it's not visible to user
- It will reduces anxiety for unexperienced user
- Provide contextual information to reduce efforts
- Provide additional information for each context
- Can be ued conveys personality. It can use polite and precise attitude
- We can put humorous exaggeration, key information.

## Errors and Dead Ends
- People hate feeling stupid
### Error should?
- look like erros, but not intimidate (use red color is possible but should not dominate the page)
- inform the users of what has happened
- Use natural plain language
- Suggest solution (ex. Sorry that password isn't right. we can hel you recover your password) 

--- Preventing error
-> if email format is wrong, the "next" button turn gray and cannot be clicked. Plus the input box turn yellow or the border turn red

- People hate getting lost


## Web Form Design
-> The way you communicate with websites
-> Communication platform with the system (backend)

-- People use online forms to:
1. Sign up to newsletters
2. checkout in online stores
3. contact a company or a person
4. create an account
5. store information for later

### Form component
- Form title
- form fields
- Submit button (usually disabled at first)
- sometime has hints/requirement (ex. password length, etc, etch)
- visibility toggle to show/preview password
- Intro copy of form (to know what is the form is about)
- state styling (clearly shown when form field is active, focus, disabled, etc)

### Anatomy of text field
- label
- placeholder
- help text (help the user understand the requirement or what is the field is about)
- Placement of the labels matters
- distinct optional or required with asterix
- clear the state (Default, focused, error, read-only, disabled)
- Users know web form, leverage that

--- simplify the form is possible

### handling erros in web form
- General error message
- field-specific error message
- error field styling
- have smart defaults, but avoid try to guess too far

### Break down long forms
- The goal is not to intimidate user with long tired form
- put the form inside several block category
- no more than 6 field. Break the fields.

## Accessibility
- Provide multisensory feedback
- Think about colour blindness (to mitigate this, you can add additional icon inside the color)
- Follow W3C colour contrast guidelent
- text to background colour ratio 14.35
- Think about the dyslexia people: 
1. Use large san serif fonts
2. Always left justify text
3. Content should be clear and concise. Use headers, short sentences, and bulleted numbered list
4. use dark grey for text
5. Preferred line length is 45 char. should not exceed 100 char
6. Use visual/auditory alerts
7. Add captions on video content
8. Reinforce text with icons
9. Use bold text rather than italics or underlines for emphasis
- Enable keyboard navigation
- provide "alt" in html to define the picture/other media
see further: a11yproject.com, bit.ly/w3-accessibility, bit.ly/aria-accessibility

## Animation in Interface Design
- Reinforce the system's feedback (ex. shake if the input is wrong)
- Assist the user (turn the input box border into red when it lost focus and the input is wrong. Understanding the whole process, by showing expanding rectangle in the top)
- Help visualise relationships and concepts (ex. when click one of the widget, the animation of expanding the page happened, when drag and drop, the item got tilted a little bit to show that the element is being dragged)
- Help establish the mood or personality


## Expertise Limits
- Many things influence usability
- Every designer has limit and need to do research and testing usability (validate the design)
- Always validate the assumptions through:
1. Peer feedback
2. Analytic
3. Expert review

## Evaluating Usability
1. Peer feedback:
a. design critique (every designer should be open for critique)
b. structured critique sessions
c. Ad hoc

2. Expert review:
a. Heuristic evaluation
b. Cognitive walkthrough
c. Unstructured

3. Following scenarios in your users' shoes
4. Structuring the report: barrie X, Y and the recommendation

## Usability Testing
- What can we test?
1. Wireframes
2. UI Mockups
3. Live websites

- Types of test
1. Moderated: sit with the user and ask in real time
2. Unmoderated: send out to user and they do it in their own time
3. In-person
4. Remote : online, screencast, etc.
5. Guerilla : ad hoc, quickly design decision.

- choosing the right of test
1. wireframe/ui mockup = moderated
2. live = unmoderated

- use the tool
1. loopback

- Recruiting person to do test
1. remote tools: user zoom
2. Friends
3. Specialist panels/ recruitment agencies
4. client's website and database

- Test itinerary
1. Intro & consent form
2. Scenario 
3. list of task (not lead the user too much, they should find their own way)

- disclaimer checklist
1. The participants know what the test is about
2. they relaxed
3. they know that they can stop
4. they know what the scenario

- active listening
1. be attentive
2. watch body language
3. focus on participant
4. give feedback
5. use follow-up questions
6. summarise

## Web analytics
-> help understand how the product is actually being used.
1. objective (what is happening in real time)
2. easier to analyse compare to qualitative data
3. answer what is happening, rather than why is happening to the website

- flow of UX research
1. find a symptom of an issue through web analytics
2. form a research problem
3. conduct qualitative usability testing
4. diagnose, redesign and iterate

- what to look at analityc?
1. which pages are the most/the least visited
2. which features are the most/the least used
3. Drop-out rate in processes
4. conversion rates
5. Performance/speed of certain pages
6. Difference in key metric between user segment

- tools:
1. hotjar: help understand what is happening in the website. following user's click, etc.
2. google analytics
3. Google tag manager
