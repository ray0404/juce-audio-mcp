- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [Analytics](classjuce_1_1Analytics.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1Analytics-members.html)

juce::Analytics Class Reference

## Detailed Description

A singleton class to manage analytics data.

Use an [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object to manage sending analytics data to one or more AnalyticsDestinations.

See also
:   [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object."), [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html "A base class for dispatching analytics events on a dedicated thread."), [AnalyticsDestination::AnalyticsEvent](structjuce_1_1AnalyticsDestination_1_1AnalyticsEvent.html "Contains information about an event to be logged.")

---

The documentation for this class was generated from the following file:

- juce\_analytics/analytics/[juce\_Analytics.h](juce__Analytics_8h.html)

Inheritance diagram for juce::Analytics:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
| void | [addDestination](#a9e8e97c64f344932a4fd56e5ab2c11ef) ([AnalyticsDestination](structjuce_1_1AnalyticsDestination.html) \*destination) |
|  | Adds an [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object.") to the list of AnalyticsDestinations managed by this [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object. |
| [OwnedArray](classjuce_1_1OwnedArray.html)< [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html) > & | [getDestinations](#a9e254485c23b0c35d4bb407e78682a6e) () |
|  | Returns the array of AnalyticsDestinations managed by this class. |
| void | [setUserId](#a08f6636d840c6103aa6455dfdbc7c2a1) ([String](classjuce_1_1String.html) newUserId) |
|  | Sets a user ID that will be added to all AnalyticsEvents sent to AnalyticsDestinations. |
| void | [setUserProperties](#af552ceea38dddbe33d1103b9c5a3224d) ([StringPairArray](classjuce_1_1StringPairArray.html) properties) |
|  | Sets some user properties that will be added to all AnalyticsEvents sent to AnalyticsDestinations. |
| void | [logEvent](#a084624a09aaa1f2e371988fd4de351e2) (const [String](classjuce_1_1String.html) &eventName, const [StringPairArray](classjuce_1_1StringPairArray.html) &parameters, int eventType=0) |
|  | Sends an AnalyticsEvent to all AnalyticsDestinations. |
| void | [setSuspended](#a4e7c14a6b4d77ed34c9376752b9b558c) (bool shouldBeSuspended) |
|  | Suspends analytics submissions to AnalyticsDestinations. |

|  |  |
| --- | --- |
| Additional Inherited Members | |
| Static Public Member Functions inherited from [juce::DeletedAtShutdown](classjuce_1_1DeletedAtShutdown.html) | |
| static void | [deleteAll](classjuce_1_1DeletedAtShutdown.html#a5f4245bec8a1fe1b39e7b8f58dfa9a81) () |
|  | Deletes all extant objects. |
| Protected Member Functions inherited from [juce::DeletedAtShutdown](classjuce_1_1DeletedAtShutdown.html) | |
|  | [DeletedAtShutdown](classjuce_1_1DeletedAtShutdown.html#a54b2d265044e9993bbea0975ff321a55) () |
|  | Creates a [DeletedAtShutdown](classjuce_1_1DeletedAtShutdown.html "Classes derived from this will be automatically deleted when the application exits.") object. |
| virtual | [~DeletedAtShutdown](classjuce_1_1DeletedAtShutdown.html#a16d31eafd646463f03e839cd6fe943da) () |
|  | Destructor. |

## Member Functions

## [◆](#a9e8e97c64f344932a4fd56e5ab2c11ef)addDestination()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::Analytics::addDestination | ( | [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html) \* | *destination* | ) |  |

Adds an [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object.") to the list of AnalyticsDestinations managed by this [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object.

The [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") class will take ownership of the [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object.") passed to this function.

Parameters
:   |  |  |
    | --- | --- |
    | destination | the [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html "An interface for handling analytics events collected by an Analytics object.") to manage |

## [◆](#a9e254485c23b0c35d4bb407e78682a6e)getDestinations()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [OwnedArray](classjuce_1_1OwnedArray.html)< [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html) > & juce::Analytics::getDestinations | ( |  | ) |  |

Returns the array of AnalyticsDestinations managed by this class.

If you have added any subclasses of [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html "A base class for dispatching analytics events on a dedicated thread.") to this class then you can remove them from this list to force them to flush any pending events.

## [◆](#a08f6636d840c6103aa6455dfdbc7c2a1)setUserId()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::Analytics::setUserId | ( | [String](classjuce_1_1String.html) | *newUserId* | ) |  |

Sets a user ID that will be added to all AnalyticsEvents sent to AnalyticsDestinations.

Parameters
:   |  |  |
    | --- | --- |
    | newUserId | the userId to add to AnalyticsEvents |

## [◆](#af552ceea38dddbe33d1103b9c5a3224d)setUserProperties()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::Analytics::setUserProperties | ( | [StringPairArray](classjuce_1_1StringPairArray.html) | *properties* | ) |  |

Sets some user properties that will be added to all AnalyticsEvents sent to AnalyticsDestinations.

Parameters
:   |  |  |
    | --- | --- |
    | properties | the userProperties to add to AnalyticsEvents |

## [◆](#a084624a09aaa1f2e371988fd4de351e2)logEvent()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::Analytics::logEvent | ( | const [String](classjuce_1_1String.html) & | *eventName*, |
|  |  | const [StringPairArray](classjuce_1_1StringPairArray.html) & | *parameters*, |
|  |  | int | *eventType* = 0 ) |

Sends an AnalyticsEvent to all AnalyticsDestinations.

The AnalyticsEvent will be timestamped, and will have the userId and userProperties populated by values previously set by calls to setUserId and setUserProperties. The name, parameters and type will be populated by the arguments supplied to this function.

Parameters
:   |  |  |
    | --- | --- |
    | eventName | the event name |
    | parameters | the event parameters |
    | eventType | (optional) an integer to indicate the event type, which will be set to 0 if not supplied. |

## [◆](#a4e7c14a6b4d77ed34c9376752b9b558c)setSuspended()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::Analytics::setSuspended | ( | bool | *shouldBeSuspended* | ) |  |

Suspends analytics submissions to AnalyticsDestinations.

Parameters
:   |  |  |
    | --- | --- |
    | shouldBeSuspended | if event submission should be suspended |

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