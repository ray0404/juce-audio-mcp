- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AnimatorSetBuilder](classjuce_1_1AnimatorSetBuilder.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1AnimatorSetBuilder-members.html)

juce::AnimatorSetBuilder Class Reference

## Detailed Description

A builder class that can be used to construct an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") wrapping an AnimatorSet implementation.

It allows you to compose larger, complex animations by executing multiple constituent [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") instances in a coordinated manner. It essentially builds an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") with an execution graph referencing other Animators.

Unlike [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html "A builder class that can be used to construct an Animator wrapping a ValueAnimator implementation."), objects of [AnimatorSetBuilder](classjuce_1_1AnimatorSetBuilder.html "A builder class that can be used to construct an Animator wrapping an AnimatorSet implementation.") returned by its member functions reference the same underlying, modifiable builder instance. For this reason [build()](#a70e2ae963513938cb7c29bc88608c165 "Builds an Animator that executes the previously described and parameterised execution graph.") can be called only once on an underlying builder instance. This is to allow you to attach Animators to different points of the execution graph.

E.g. to have two functions followed by different amounts of delay, each followed by another function you would write the following.

// Both objects reference the same execution graph, but also refer to different Animators in it

auto builderReferencingFirst = [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) { firstFunction };

auto builderReferencingSecond = builderReferencingFirst.togetherWith (secondFunction);

builderReferencingFirst.followedBy (200).followedBy (thirdFunction);

builderReferencingSecond.followedBy (500).followedBy (fourthFunction);

// You could use any one of the builder objects that refer to the same execution graph

auto animator = builderReferencingFirst.build();

[juce::AnimatorSetBuilder::AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb)

AnimatorSetBuilder(Animator startingAnimator)

Creates a new builder instance specifying the startingAnimator as the first Animator that is started.

---

The documentation for this class was generated from the following file:

- juce\_animation/animation/[juce\_AnimatorSetBuilder.h](juce__AnimatorSetBuilder_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) ([Animator](classjuce_1_1Animator.html) startingAnimator) |
|  | Creates a new builder instance specifying the startingAnimator as the first [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") that is started. |
|  | [AnimatorSetBuilder](#a15568d28ca0f917456a96ff0c9ff659c) (double delayMs) |
|  | Creates a builder with an empty starting animation that completes after delayMs. |
|  | [AnimatorSetBuilder](#ac5f8c171fb3d40c0171caac1571de7ce) (std::function< void()> cb) |
|  | Creates a builder with a starting animation that completes at the first update and executes the provided callback function. |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) | [togetherWith](#a4f811078addc54f8f6461268958b8428) ([Animator](classjuce_1_1Animator.html) animator) |
|  | Adds an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing at the same time as the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object. |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) | [togetherWith](#a705d5ef48bfd60d0a7cfdda3a2e60b6a) (double delayMs) |
|  | Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing at the same time as the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object, and completes in delayMs. |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) | [togetherWith](#a7bdb1f0ce6684073532d2f07bee277ba) (std::function< void()> cb) |
|  | Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing at the same time as the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object, completes upon its first update, and executes the provided callback. |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) | [followedBy](#a5bf29324c96380fc58e31dbe7af9d00e) ([Animator](classjuce_1_1Animator.html) animator) |
|  | Adds an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing after the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object completes. |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) | [followedBy](#a8ef0f382a0049b39a339384e940510f7) (double delayMs) |
|  | Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing after the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object. |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) | [followedBy](#a80ec7b9d23d809fcda1a58e336fe901b) (std::function< void()> cb) |
|  | Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing after the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object, completes upon its first update, and executes the provided callback. |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) | [withTimeTransform](#a47a37da5060a7e79c398d641f16c7cbd) (std::function< double(double)> transform) |
|  | Specifies a time transformation function that the built [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") should utilise, allowing accelerating and decelerating the entire set of Animators. |
| [Animator](classjuce_1_1Animator.html) | [build](#a70e2ae963513938cb7c29bc88608c165) () |
|  | Builds an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") that executes the previously described and parameterised execution graph. |

## Constructors and Destructors

## [◆](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb)AnimatorSetBuilder() [1/3]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::AnimatorSetBuilder::AnimatorSetBuilder | ( | [Animator](classjuce_1_1Animator.html) | *startingAnimator* | ) |  | | explicit |

Creates a new builder instance specifying the startingAnimator as the first [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") that is started.

Referenced by [build()](#a70e2ae963513938cb7c29bc88608c165), [followedBy()](#a5bf29324c96380fc58e31dbe7af9d00e), [followedBy()](#a8ef0f382a0049b39a339384e940510f7), [followedBy()](#a80ec7b9d23d809fcda1a58e336fe901b), [togetherWith()](#a4f811078addc54f8f6461268958b8428), [togetherWith()](#a705d5ef48bfd60d0a7cfdda3a2e60b6a), [togetherWith()](#a7bdb1f0ce6684073532d2f07bee277ba), and [withTimeTransform()](#a47a37da5060a7e79c398d641f16c7cbd).

## [◆](#a15568d28ca0f917456a96ff0c9ff659c)AnimatorSetBuilder() [2/3]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::AnimatorSetBuilder::AnimatorSetBuilder | ( | double | *delayMs* | ) |  | | explicit |

Creates a builder with an empty starting animation that completes after delayMs.

## [◆](#ac5f8c171fb3d40c0171caac1571de7ce)AnimatorSetBuilder() [3/3]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::AnimatorSetBuilder::AnimatorSetBuilder | ( | std::function< void()> | *cb* | ) |  | | explicit |

Creates a builder with a starting animation that completes at the first update and executes the provided callback function.

## Member Functions

## [◆](#a4f811078addc54f8f6461268958b8428)togetherWith() [1/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) juce::AnimatorSetBuilder::togetherWith | ( | [Animator](classjuce_1_1Animator.html) | *animator* | ) |  |

Adds an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing at the same time as the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

## [◆](#a705d5ef48bfd60d0a7cfdda3a2e60b6a)togetherWith() [2/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) juce::AnimatorSetBuilder::togetherWith | ( | double | *delayMs* | ) |  |

Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing at the same time as the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object, and completes in delayMs.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

## [◆](#a7bdb1f0ce6684073532d2f07bee277ba)togetherWith() [3/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) juce::AnimatorSetBuilder::togetherWith | ( | std::function< void()> | *cb* | ) |  |

Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing at the same time as the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object, completes upon its first update, and executes the provided callback.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

## [◆](#a5bf29324c96380fc58e31dbe7af9d00e)followedBy() [1/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) juce::AnimatorSetBuilder::followedBy | ( | [Animator](classjuce_1_1Animator.html) | *animator* | ) |  |

Adds an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing after the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object completes.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

## [◆](#a8ef0f382a0049b39a339384e940510f7)followedBy() [2/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) juce::AnimatorSetBuilder::followedBy | ( | double | *delayMs* | ) |  |

Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing after the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

## [◆](#a80ec7b9d23d809fcda1a58e336fe901b)followedBy() [3/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) juce::AnimatorSetBuilder::followedBy | ( | std::function< void()> | *cb* | ) |  |

Adds an empty [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to the execution graph that will start executing after the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") provided last to this builder object, completes upon its first update, and executes the provided callback.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

## [◆](#a47a37da5060a7e79c398d641f16c7cbd)withTimeTransform()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [AnimatorSetBuilder](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb) juce::AnimatorSetBuilder::withTimeTransform | ( | std::function< double(double)> | *transform* | ) |  |

Specifies a time transformation function that the built [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") should utilise, allowing accelerating and decelerating the entire set of Animators.

The provided function should be monotonically increasing.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

## [◆](#a70e2ae963513938cb7c29bc88608c165)build()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [Animator](classjuce_1_1Animator.html) juce::AnimatorSetBuilder::build | ( |  | ) |  |

Builds an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") that executes the previously described and parameterised execution graph.

This function should only be called once for every [AnimatorSetBuilder](classjuce_1_1AnimatorSetBuilder.html "A builder class that can be used to construct an Animator wrapping an AnimatorSet implementation.") created by its public constructor.

References [AnimatorSetBuilder()](#a3a3a0ebdbf85eb351bbfa7f10c0ed6eb).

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