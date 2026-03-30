- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1AnimatorUpdater-members.html)

juce::AnimatorUpdater Class Reference

## Detailed Description

Helper class to update several animators at once, without owning or otherwise extending the lifetimes of those animators.

The intended use case is to register Animators with an updater as opposed to separately calling [Animator::update()](classjuce_1_1Animator.html#ad480c6cd1bb01cd78067f9e7ae185d96 "Called periodically for active Animators by the AnimatorUpdater classes.") on each of them. Calling [update()](#aa9c39c69f7a1c2525b8547dd8f3d70ca "Calls Animator::update() for all registered Animators that are still alive.") then will update all registered Animators. In case an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...")'s underlying implementation is deleted (all [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") objects that were strongly referencing it were deleted) it is automatically removed by the [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes...").

If you want to update all your Animators in sync with the display refresh you will probably want to use the [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.").

The order in which [Animator::update()](classjuce_1_1Animator.html#ad480c6cd1bb01cd78067f9e7ae185d96 "Called periodically for active Animators by the AnimatorUpdater classes.") functions are called for registered Animators is not specified, as Animators should be implemented in a way where it doesn't matter.

See also
:   [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.")

---

The documentation for this class was generated from the following file:

- juce\_animation/animation/[juce\_AnimatorUpdater.h](juce__AnimatorUpdater_8h.html)

Inheritance diagram for juce::AnimatorUpdater:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
| void | [addAnimator](#adfa98bfff8e95ef3898980c0b603d845) (const [Animator](classjuce_1_1Animator.html) &animator) |
|  | Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater. |
| void | [addAnimator](#ade3280d88ce14271a00a1bf4b55146ae) (const [Animator](classjuce_1_1Animator.html) &animator, std::function< void()> onComplete) |
|  | Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater and specifies a callback to be called upon the completion of the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build..."). |
| void | [removeAnimator](#ad1ef2317519c5ab21c177c1335244aae) (const [Animator](classjuce_1_1Animator.html) &animator) |
|  | Removes an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build..."). |
| void | [update](#aa9c39c69f7a1c2525b8547dd8f3d70ca) () |
|  | Calls [Animator::update()](classjuce_1_1Animator.html#ad480c6cd1bb01cd78067f9e7ae185d96 "Called periodically for active Animators by the AnimatorUpdater classes.") for all registered Animators that are still alive. |
| void | [update](#a2e3194e412eefc935720bd7c90ec49c9) (double timestampMs) |
|  | Calls [Animator::update()](classjuce_1_1Animator.html#ad480c6cd1bb01cd78067f9e7ae185d96 "Called periodically for active Animators by the AnimatorUpdater classes.") for all registered Animators that are still alive. |

## Member Functions

## [◆](#adfa98bfff8e95ef3898980c0b603d845)addAnimator() [1/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::AnimatorUpdater::addAnimator | ( | const [Animator](classjuce_1_1Animator.html) & | *animator* | ) |  |

Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater.

## [◆](#ade3280d88ce14271a00a1bf4b55146ae)addAnimator() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::AnimatorUpdater::addAnimator | ( | const [Animator](classjuce_1_1Animator.html) & | *animator*, |
|  |  | std::function< void()> | *onComplete* ) |

Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater and specifies a callback to be called upon the completion of the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...").

This callback can be used for cleanup purposes e.g.

animatorUpdater.addAnimator (someComponentPtr->getAnimator(),

[&someComponentPtr] { someComponentPtr.reset(); });

## [◆](#ad1ef2317519c5ab21c177c1335244aae)removeAnimator()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::AnimatorUpdater::removeAnimator | ( | const [Animator](classjuce_1_1Animator.html) & | *animator* | ) |  |

Removes an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...").

## [◆](#aa9c39c69f7a1c2525b8547dd8f3d70ca)update() [1/2]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::AnimatorUpdater::update | ( |  | ) |  |

Calls [Animator::update()](classjuce_1_1Animator.html#ad480c6cd1bb01cd78067f9e7ae185d96 "Called periodically for active Animators by the AnimatorUpdater classes.") for all registered Animators that are still alive.

References to deleted Animators are removed.

Uses [Time::getMillisecondCounterHiRes()](classjuce_1_1Time.html#a4f84742100383e6904d12470d94fefca "Returns the number of millisecs since a fixed event (usually system startup).") to calculate the necessary timestamp. Consider using a [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.") instead for using timestamps that are synchronised across all [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.") instances.

Referenced by [juce::VBlankAnimatorUpdater::VBlankAnimatorUpdater()](classjuce_1_1VBlankAnimatorUpdater.html#acdcaf4bf185e67675bced01106e8d7c2).

## [◆](#a2e3194e412eefc935720bd7c90ec49c9)update() [2/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::AnimatorUpdater::update | ( | double | *timestampMs* | ) |  |

Calls [Animator::update()](classjuce_1_1Animator.html#ad480c6cd1bb01cd78067f9e7ae185d96 "Called periodically for active Animators by the AnimatorUpdater classes.") for all registered Animators that are still alive.

References to deleted Animators are removed.

The supplied timestamp should be monotonically increasing for correct behaviour. Ideally this should be a timestamp supplied by a [VBlankAttachment](classjuce_1_1VBlankAttachment.html "Helper class to synchronise Component updates to the vertical blank event of the display that the Com..."). Consider using the [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.") class, which takes care of supplying the right timestamp.

See also
:   [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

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