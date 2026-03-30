- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ButtonTracker](classjuce_1_1ButtonTracker.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1ButtonTracker-members.html)

juce::ButtonTracker Class Reference

## Detailed Description

A class that automatically sends analytics events to the [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") singleton when a button is clicked.

See also
:   [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data."), [AnalyticsDestination::AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html "Contains information about an event to be logged.")

---

The documentation for this class was generated from the following file:

- juce\_analytics/analytics/[juce\_ButtonTracker.h](juce__ButtonTracker_8h.html)

Inheritance diagram for juce::ButtonTracker:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [ButtonTracker](#ab63f00af3059f93d6e4deddd4fd0e56b) ([Button](classjuce_1_1Button.html) &buttonToTrack, const [String](classjuce_1_1String.html) &triggeredEventName, const [StringPairArray](classjuce_1_1StringPairArray.html) &triggeredEventParameters={}, int triggeredEventType=0) |
|  | Creating one of these automatically sends analytics events to the [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") singleton when the corresponding button is clicked. |
|  | [~ButtonTracker](#a4e5cef91060e69e85c73a7b102ccddd7) () override |
|  | Destructor. |

## Constructors and Destructors

## [◆](#ab63f00af3059f93d6e4deddd4fd0e56b)ButtonTracker()

|  |  |  |  |
| --- | --- | --- | --- |
| juce::ButtonTracker::ButtonTracker | ( | [Button](classjuce_1_1Button.html) & | *buttonToTrack*, |
|  |  | const [String](classjuce_1_1String.html) & | *triggeredEventName*, |
|  |  | const [StringPairArray](classjuce_1_1StringPairArray.html) & | *triggeredEventParameters* = {}, |
|  |  | int | *triggeredEventType* = 0 ) |

Creating one of these automatically sends analytics events to the [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") singleton when the corresponding button is clicked.

The name and parameters of the analytics event will be populated from the variables supplied here. If clicking changes the button's state then the parameters will have a {"ButtonState", "On"/"Off"} entry added.

Parameters
:   |  |  |
    | --- | --- |
    | buttonToTrack | the button to track |
    | triggeredEventName | the name of the generated event |
    | triggeredEventParameters | the parameters to add to the generated event |
    | triggeredEventType | (optional) an integer to indicate the event type, which will be set to 0 if not supplied. |

See also
:   [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data."), [AnalyticsDestination::AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html "Contains information about an event to be logged.")

Referenced by [~ButtonTracker()](#a4e5cef91060e69e85c73a7b102ccddd7).

## [◆](#a4e5cef91060e69e85c73a7b102ccddd7)~ButtonTracker()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::ButtonTracker::~ButtonTracker | ( |  | ) |  | | override |

Destructor.

References [ButtonTracker()](#ab63f00af3059f93d6e4deddd4fd0e56b).

### Purchase

[Get JUCE](https://juce.com/get-juce/)

### Discover

[What's New in JUCE](https://juce.com/juce/whats-new/)[Features](https://juce.com/juce/features/)

### Learn

[Documentaion](https://juce.com/learn/documentation/)[Tutorials](https://juce.com/learn/tutorials/)[Made with JUCE](https://juce.com/stories/)[Resources](https://juce.com/resources/)

### Support

[JUCE Forum](https://forum.juce.com/)[Newsletter](https://juce.com/newsletter)[Archive](https://juce.com/archive/)

### About

[Contact Us](https://juce.com/contact-us/)[JUCE Legal](https://juce.com/juce-legal/)[JUCE Licensing FAQ](https://juce.com/get-juce)

### Events

[Audio Developer Conference](https://audio.dev)

Â© Raw Material Software Limited