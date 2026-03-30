- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1VBlankAnimatorUpdater-members.html)

juce::VBlankAnimatorUpdater Class Reference

## Detailed Description

Similar to [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."), but automatically calls [update()](classjuce_1_1AnimatorUpdater.html#aa9c39c69f7a1c2525b8547dd8f3d70ca "Calls Animator::update() for all registered Animators that are still alive.") whenever the screen refreshes.

---

The documentation for this class was generated from the following file:

- juce\_animation/animation/[juce\_VBlankAnimatorUpdater.h](juce__VBlankAnimatorUpdater_8h.html)

Inheritance diagram for juce::VBlankAnimatorUpdater:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [VBlankAnimatorUpdater](#acdcaf4bf185e67675bced01106e8d7c2) ([Component](classjuce_1_1Component.html) \*c) |
|  | Constructs a [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.") that is synchronised to the refresh rate of the monitor that the provided [Component](classjuce_1_1Component.html "The base class for all JUCE user-interface objects.") is being displayed on. |
| void | [addAnimator](#adfa98bfff8e95ef3898980c0b603d845) (const [Animator](classjuce_1_1Animator.html) &animator) |
|  | Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater. |
| void | [addAnimator](#ade3280d88ce14271a00a1bf4b55146ae) (const [Animator](classjuce_1_1Animator.html) &animator, std::function< void()> onComplete) |
|  | Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater and specifies a callback to be called upon the completion of the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build..."). |
| void | [removeAnimator](#ad1ef2317519c5ab21c177c1335244aae) (const [Animator](classjuce_1_1Animator.html) &animator) |
|  | Removes an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build..."). |

## Constructors and Destructors

## [◆](#acdcaf4bf185e67675bced01106e8d7c2)VBlankAnimatorUpdater()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::VBlankAnimatorUpdater::VBlankAnimatorUpdater | ( | [Component](classjuce_1_1Component.html) \* | *c* | ) |  | | inlineexplicit |

Constructs a [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.") that is synchronised to the refresh rate of the monitor that the provided [Component](classjuce_1_1Component.html "The base class for all JUCE user-interface objects.") is being displayed on.

References [juce::AnimatorUpdater::update()](classjuce_1_1AnimatorUpdater.html#aa9c39c69f7a1c2525b8547dd8f3d70ca).

## Member Functions

## [◆](#adfa98bfff8e95ef3898980c0b603d845)addAnimator() [1/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void [juce::AnimatorUpdater::addAnimator](classjuce_1_1AnimatorUpdater.html#adfa98bfff8e95ef3898980c0b603d845) | ( | const [Animator](classjuce_1_1Animator.html) & | *animator* | ) |  |

Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater.

## [◆](#ade3280d88ce14271a00a1bf4b55146ae)addAnimator() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void [juce::AnimatorUpdater::addAnimator](classjuce_1_1AnimatorUpdater.html#adfa98bfff8e95ef3898980c0b603d845) | ( | const [Animator](classjuce_1_1Animator.html) & | *animator*, |
|  |  | std::function< void()> | *onComplete* ) |

Registers an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with the updater and specifies a callback to be called upon the completion of the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...").

This callback can be used for cleanup purposes e.g.

animatorUpdater.addAnimator (someComponentPtr->getAnimator(),

[&someComponentPtr] { someComponentPtr.reset(); });

## [◆](#ad1ef2317519c5ab21c177c1335244aae)removeAnimator()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void [juce::AnimatorUpdater::removeAnimator](classjuce_1_1AnimatorUpdater.html#ad1ef2317519c5ab21c177c1335244aae) | ( | const [Animator](classjuce_1_1Animator.html) & | *animator* | ) |  |

Removes an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...").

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