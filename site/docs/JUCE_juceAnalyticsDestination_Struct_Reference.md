- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html)

[Classes](#nested-classes) |
[Public Member Functions](#pub-methods) |
[List of all members](structjuce_1_1AnalyticsDestination-members.html)

juce::AnalyticsDestination Struct Referenceabstract

## Detailed Description

An interface for handling analytics events collected by an [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object.

For basic analytics logging you can implement this interface and add your class to an [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object.

For more advanced logging you may want to subclass [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html "A base class for dispatching analytics events on a dedicated thread.") instead, which is more suitable for interacting with web servers and other time consuming destinations.

See also
:   [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data."), [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html "A base class for dispatching analytics events on a dedicated thread.")

---

The documentation for this struct was generated from the following file:

- juce\_analytics/destinations/[juce\_AnalyticsDestination.h](juce__AnalyticsDestination_8h.html)

Inheritance diagram for juce::AnalyticsDestination:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Classes | |
| struct | [AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html) |
|  | Contains information about an event to be logged. [More...](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html#details) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [AnalyticsDestination](#a6f440ae52098f0322a90737597395e77) ()=default |
|  | Constructor. |
| virtual | [~AnalyticsDestination](#aec98b516d1b62ff58f8b89dae8f64a2b) ()=default |
|  | Destructor. |
| virtual void | [logEvent](#a3f8bd8ce4b44829b9f5a6de379a7b4c9) (const [AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html) &event)=0 |
|  | When an [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object.") is added to an [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object this method is called when an analytics event is triggered from the [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object. |

## Constructors and Destructors

## [◆](#a6f440ae52098f0322a90737597395e77)AnalyticsDestination()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::AnalyticsDestination::AnalyticsDestination | ( |  | ) |  | | default |

Constructor.

Referenced by [logEvent()](#a3f8bd8ce4b44829b9f5a6de379a7b4c9).

## [◆](#aec98b516d1b62ff58f8b89dae8f64a2b)~AnalyticsDestination()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual juce::AnalyticsDestination::~AnalyticsDestination | ( |  | ) |  | | virtualdefault |

Destructor.

## Member Functions

## [◆](#a3f8bd8ce4b44829b9f5a6de379a7b4c9)logEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::AnalyticsDestination::logEvent | ( | const [AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html) & | *event* | ) |  | | pure virtual |

When an [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object.") is added to an [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object this method is called when an analytics event is triggered from the [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object.

Override this method to log the event information somewhere useful.

Implemented in [juce::ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html#a17382ef5eb35b3a42c82baf7f69251f3).

References [AnalyticsDestination()](#a6f440ae52098f0322a90737597395e77).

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