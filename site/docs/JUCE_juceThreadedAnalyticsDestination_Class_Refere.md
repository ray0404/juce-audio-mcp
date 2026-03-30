- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html)

[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[List of all members](classjuce_1_1ThreadedAnalyticsDestination-members.html)

juce::ThreadedAnalyticsDestination Class Referenceabstract

## Detailed Description

A base class for dispatching analytics events on a dedicated thread.

This class is particularly useful for sending analytics events to a web server without blocking the message thread. It can also save (and restore) events that were not dispatched so no information is lost when an internet connection is absent or something else prevents successful logging.

Once startAnalyticsThread is called the logBatchedEvents method is periodically invoked on an analytics thread, with the period determined by calls to setBatchPeriod. Here events are grouped together into batches, with the maximum batch size set by the implementation of getMaximumBatchSize.

It's important to call stopAnalyticsThread in the destructor of your subclass (or before then) to give the analytics thread time to shut down. Calling stopAnalyticsThread will, in turn, call stopLoggingEvents, which you should use to terminate the currently running logBatchedEvents call.

See also
:   [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data."), [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object."), [AnalyticsDestination::AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html "Contains information about an event to be logged.")

---

The documentation for this class was generated from the following file:

- juce\_analytics/destinations/[juce\_ThreadedAnalyticsDestination.h](juce__ThreadedAnalyticsDestination_8h.html)

Inheritance diagram for juce::ThreadedAnalyticsDestination:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [ThreadedAnalyticsDestination](#abed83b969ee29697139d03e72f151ceb) (const [String](classjuce_1_1String.html) &threadName="Analytics thread") |
|  | Creates a [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html "A base class for dispatching analytics events on a dedicated thread."). |
|  | [~ThreadedAnalyticsDestination](#ac9ec4fed40fb4004f1747e147206e113) () override |
|  | Destructor. |
| virtual int | [getMaximumBatchSize](#ac3ad36cb49e7eefcfbc23d1aafecd82e) ()=0 |
|  | Override this method to provide the maximum batch size you can handle in your subclass. |
| virtual bool | [logBatchedEvents](#a008313c23cb182df15c1d8cf8b692446) (const [Array](classjuce_1_1Array.html)< [AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html) > &events)=0 |
|  | This method will be called periodically on the analytics thread. |
| virtual void | [stopLoggingEvents](#ab5ed06a43a2783ad5d1174e00b0ba2ca) ()=0 |
|  | You must always call stopAnalyticsThread in the destructor of your subclass (or before then) to give the analytics thread time to shut down. |
| void | [setBatchPeriod](#a4349ff4321a68f1f13b904c2a534a016) (int newSubmissionPeriodMilliseconds) |
|  | Call this to set the period between logBatchedEvents invocations. |
| void | [logEvent](#a17382ef5eb35b3a42c82baf7f69251f3) (const [AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html) &event) override final |
|  | Adds an event to the queue, which will ultimately be submitted to logBatchedEvents. |
| Public Member Functions inherited from [juce::AnalyticsDestination](structjuce_1_1AnalyticsDestination.html) | |
|  | [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html#a6f440ae52098f0322a90737597395e77) ()=default |
|  | Constructor. |
| virtual | [~AnalyticsDestination](structjuce_1_1AnalyticsDestination.html#aec98b516d1b62ff58f8b89dae8f64a2b) ()=default |
|  | Destructor. |

|  |  |
| --- | --- |
| Protected Member Functions | |
| void | [startAnalyticsThread](#a7d980cbc9c13a121764b65733ad5ded5) (int initialBatchPeriodMilliseconds) |
|  | Starts the analytics thread, with an initial event batching period. |
| void | [stopAnalyticsThread](#aed192ad2dbd98d6bb2142ea26b7031dc) (int timeoutMilliseconds) |
|  | Triggers the shutdown of the analytics thread. |

## Constructors and Destructors

## [◆](#abed83b969ee29697139d03e72f151ceb)ThreadedAnalyticsDestination()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::ThreadedAnalyticsDestination::ThreadedAnalyticsDestination | ( | const [String](classjuce_1_1String.html) & | *threadName* = "Analytics thread" | ) |  |

Creates a [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html "A base class for dispatching analytics events on a dedicated thread.").

Parameters
:   |  |  |
    | --- | --- |
    | threadName | used to identify the analytics thread in debug builds |

Referenced by [stopAnalyticsThread()](#aed192ad2dbd98d6bb2142ea26b7031dc).

## [◆](#ac9ec4fed40fb4004f1747e147206e113)~ThreadedAnalyticsDestination()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::ThreadedAnalyticsDestination::~ThreadedAnalyticsDestination | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#ac3ad36cb49e7eefcfbc23d1aafecd82e)getMaximumBatchSize()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual int juce::ThreadedAnalyticsDestination::getMaximumBatchSize | ( |  | ) |  | | pure virtual |

Override this method to provide the maximum batch size you can handle in your subclass.

Calls to logBatchedEvents will contain no more than this number of events.

## [◆](#a008313c23cb182df15c1d8cf8b692446)logBatchedEvents()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual bool juce::ThreadedAnalyticsDestination::logBatchedEvents | ( | const [Array](classjuce_1_1Array.html)< [AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html) > & | *events* | ) |  | | pure virtual |

This method will be called periodically on the analytics thread.

If this method returns false then the subsequent call of this function will contain the same events as previous call, plus any new events that have been generated in the period between calls. The order of events will not be changed. This allows you to retry logging events until they are logged successfully.

Parameters
:   |  |  |
    | --- | --- |
    | events | a list of events to be logged |

Returns
:   if the events were successfully logged

## [◆](#ab5ed06a43a2783ad5d1174e00b0ba2ca)stopLoggingEvents()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::ThreadedAnalyticsDestination::stopLoggingEvents | ( |  | ) |  | | pure virtual |

You must always call stopAnalyticsThread in the destructor of your subclass (or before then) to give the analytics thread time to shut down.

Calling stopAnalyticsThread triggers a call to this method. At this point you are guaranteed that logBatchedEvents has been called for the last time and you should make sure that the current call to logBatchedEvents finishes as quickly as possible. This method and a subsequent call to saveUnloggedEvents must both complete before the timeout supplied to stopAnalyticsThread.

In a normal use case stopLoggingEvents will be called on the message thread from the destructor of your [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html "A base class for dispatching analytics events on a dedicated thread.") subclass, and must stop the logBatchedEvents method which is running on the analytics thread.

See also
:   [stopAnalyticsThread](#aed192ad2dbd98d6bb2142ea26b7031dc "Triggers the shutdown of the analytics thread.")

## [◆](#a4349ff4321a68f1f13b904c2a534a016)setBatchPeriod()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::ThreadedAnalyticsDestination::setBatchPeriod | ( | int | *newSubmissionPeriodMilliseconds* | ) |  |

Call this to set the period between logBatchedEvents invocations.

This method is thread safe and can be used to implements things like exponential backoff in logBatchedEvents calls.

Parameters
:   |  |  |
    | --- | --- |
    | newSubmissionPeriodMilliseconds | the new submission period to use in milliseconds |

## [◆](#a17382ef5eb35b3a42c82baf7f69251f3)logEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ThreadedAnalyticsDestination::logEvent | ( | const [AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html) & | *event* | ) |  | | finaloverridevirtual |

Adds an event to the queue, which will ultimately be submitted to logBatchedEvents.

This method is thread safe.

Parameters
:   |  |  |
    | --- | --- |
    | event | the analytics event to add to the queue |

Implements [juce::AnalyticsDestination](structjuce_1_1AnalyticsDestination.html#a3f8bd8ce4b44829b9f5a6de379a7b4c9).

## [◆](#a7d980cbc9c13a121764b65733ad5ded5)startAnalyticsThread()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ThreadedAnalyticsDestination::startAnalyticsThread | ( | int | *initialBatchPeriodMilliseconds* | ) |  | | protected |

Starts the analytics thread, with an initial event batching period.

Parameters
:   |  |  |
    | --- | --- |
    | initialBatchPeriodMilliseconds | the initial event batching period in milliseconds |

## [◆](#aed192ad2dbd98d6bb2142ea26b7031dc)stopAnalyticsThread()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ThreadedAnalyticsDestination::stopAnalyticsThread | ( | int | *timeoutMilliseconds* | ) |  | | protected |

Triggers the shutdown of the analytics thread.

You must call this method in the destructor of your subclass (or before then) to give the analytics thread time to shut down.

This method invokes stopLoggingEvents and you should ensure that both the analytics thread and a call to saveUnloggedEvents are able to finish before the supplied timeout. This timeout is important because on platforms like iOS an app is killed if it takes too long to shut down.

Parameters
:   |  |  |
    | --- | --- |
    | timeoutMilliseconds | the number of milliseconds before the analytics thread is forcibly terminated |

References [ThreadedAnalyticsDestination()](#abed83b969ee29697139d03e72f151ceb).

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