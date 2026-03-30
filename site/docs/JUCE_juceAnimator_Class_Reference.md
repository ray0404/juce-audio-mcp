- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [Animator](classjuce_1_1Animator.html)

[Classes](#nested-classes) |
[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1Animator-members.html)

juce::Animator Class Reference

## Detailed Description

Wrapper class for managing the lifetime of all the different animator kinds created through the builder classes.

It uses reference counting. If you copy an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") the resulting object will refer to the same underlying instance, and the underlying instance is guaranteed to remain valid for as long as you have an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object referencing it.

An [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object can be registered with the [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."), which only stores a weak reference to the underlying instance. If an [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes...") references the underlying instance and it becomes deleted due to all [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") objects being deleted, the updater will automatically remove it from its queue, so manually removing it is not required.

See also
:   [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html "A builder class that can be used to construct an Animator wrapping a ValueAnimator implementation."), [AnimatorSetBuilder](classjuce_1_1AnimatorSetBuilder.html "A builder class that can be used to construct an Animator wrapping an AnimatorSet implementation."), [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."), [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.")

---

The documentation for this class was generated from the following file:

- juce\_animation/animation/[juce\_Animator.h](juce__Animator_8h.html)

|  |  |
| --- | --- |
| Classes | |
| struct | [Compare](structjuce_1_1Animator_1_1Compare.html) |
|  | Comparison function used by the implementation to store Animators in ordered collections. [More...](structjuce_1_1Animator_1_1Compare.html#details) |
| class | [Weak](classjuce_1_1Animator_1_1Weak.html) |

|  |  |
| --- | --- |
| Public Types | |
| enum class | [Status](#aa3767a0c46b86e34191c8876af52e42c) { [idle](#aa3767a0c46b86e34191c8876af52e42caec2f993aec2c27fc750119ab17b16cdb) , [inProgress](#aa3767a0c46b86e34191c8876af52e42ca292db71ff1a82008b52bc6f74bd0419e) , [finished](#aa3767a0c46b86e34191c8876af52e42caa5d7ceb2c59b8cee46c2953fec9abc19) } |
|  | The state of an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") that determines how AnimatorUpdaters and other Animators will interact with it. [More...](#aa3767a0c46b86e34191c8876af52e42c) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [Animator](#a76a10827e7ba37a0f8f8e434a48ecf50) (std::shared\_ptr< Impl >) |
| double | [getDurationMs](#a56d467ba9c8e752a0acb3de265baeabe) () const |
|  | Returns the total animation duration in milliseconds. |
| void | [start](#a412bc29586fd5ec461fb1501cd6a96a3) () const |
|  | Marks the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") ready for starting. |
| void | [complete](#af5c25bab5c67f253c68ca712cbe7c438) () const |
|  | Marks the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") ready to be completed. |
| [Status](#aa3767a0c46b86e34191c8876af52e42c) | [update](#ad480c6cd1bb01cd78067f9e7ae185d96) (double timestampMs) const |
|  | Called periodically for active Animators by the [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes...") classes. |
| bool | [isComplete](#aa51f00f7a361c0f1cd60c0c4d7cd0102) () const |
|  | Returns true if the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") has reached the point of completion either because [complete()](#af5c25bab5c67f253c68ca712cbe7c438 "Marks the Animator ready to be completed.") has been called on it, or in case of the ValueAnimator, if it reached a progress of >= 1.0. |
| [Weak](classjuce_1_1Animator_1_1Weak.html) | [makeWeak](#a9550c743959c5485c67eedcdfac20674) () const |

## Member Enums

## [◆](#aa3767a0c46b86e34191c8876af52e42c)Status

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::Animator::Status](#aa3767a0c46b86e34191c8876af52e42c) | | strong |

The state of an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") that determines how AnimatorUpdaters and other Animators will interact with it.

| Enumerator | |
| --- | --- |
| idle | The [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") is idle and its state is not progressing even if it is attached to an [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."). |
| inProgress | The [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") is active and its state is progressing whenever its update function is called. |
| finished | The [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") finished its run and its onCompletion callback may be called.  It requires no further calls to its update function. |

## Constructors and Destructors

## [◆](#a76a10827e7ba37a0f8f8e434a48ecf50)Animator()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::Animator::Animator | ( | std::shared\_ptr< Impl > |  | ) |  | | explicit |

Referenced by [juce::Animator::Weak::lock()](classjuce_1_1Animator_1_1Weak.html#a542ca08b125aede99f47d25cad5c5645), and [juce::Animator::Compare::operator()()](structjuce_1_1Animator_1_1Compare.html#aaefff540e8a891a1470770bfffb611d2).

## Member Functions

## [◆](#a56d467ba9c8e752a0acb3de265baeabe)getDurationMs()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| double juce::Animator::getDurationMs | ( |  | ) | const |

Returns the total animation duration in milliseconds.

## [◆](#a412bc29586fd5ec461fb1501cd6a96a3)start()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::Animator::start | ( |  | ) | const |

Marks the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") ready for starting.

You must call this function to allow the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to move out of the idle state.

After calling this function the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...")'s on start callback will be executed at the next update immediately followed by the first call to it's update function.

You can call this function before or after adding the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to an [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."). Until [start()](#a412bc29586fd5ec461fb1501cd6a96a3 "Marks the Animator ready for starting.") is called the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") will just sit idly in the updater's queue.

## [◆](#af5c25bab5c67f253c68ca712cbe7c438)complete()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::Animator::complete | ( |  | ) | const |

Marks the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") ready to be completed.

ValueAnimators will be completed automatically when they reach a progress >= 1.0 unless they are infinitely running. AnimatorSets will also complete on their own when all of their constituent Animators complete.

Using this function you can fast track the completion of an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build..."). After calling this function isComplete will return true, and it's guaranteed that you will receive an update callback with a progress value of 1.0. After this the onComplete callback will be executed.

## [◆](#ad480c6cd1bb01cd78067f9e7ae185d96)update()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [Status](#aa3767a0c46b86e34191c8876af52e42c) juce::Animator::update | ( | double | *timestampMs* | ) | const |

Called periodically for active Animators by the [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes...") classes.

The passed in timestamp must be monotonically increasing. This allows the underlying [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to follow its progression towards completion.

While you can call this function in special circumstances, you will generally want an [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes...") to do it. Using the [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.") ensures that update is called in sync with the monitor's vertical refresh resulting in smooth animations.

See also
:   [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."), [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html "Similar to AnimatorUpdater, but automatically calls update() whenever the screen refreshes.")

## [◆](#aa51f00f7a361c0f1cd60c0c4d7cd0102)isComplete()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| bool juce::Animator::isComplete | ( |  | ) | const |

Returns true if the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") has reached the point of completion either because [complete()](#af5c25bab5c67f253c68ca712cbe7c438 "Marks the Animator ready to be completed.") has been called on it, or in case of the ValueAnimator, if it reached a progress of >= 1.0.

You typically don't need to call this function, because in any case a completed [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") will receive an update callback with a progress value of 1.0 and following that the on complete callback will be called.

## [◆](#a9550c743959c5485c67eedcdfac20674)makeWeak()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Weak](classjuce_1_1Animator_1_1Weak.html) juce::Animator::makeWeak | ( |  | ) | const | | inline |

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