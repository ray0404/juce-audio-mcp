- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1ValueAnimatorBuilder-members.html)

juce::ValueAnimatorBuilder Class Reference

## Detailed Description

A builder class that can be used to construct an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") wrapping a ValueAnimator implementation.

Every [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html "A builder class that can be used to construct an Animator wrapping a ValueAnimator implementation.") object is immutable, and every "with..." function returns a new object. Each object can be used independently and as many times as required to build an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object.

Calling [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") multiple times will return an independent [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object referencing a new instance of the underlying implementation. Such [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") objects don't affect each other's lifetime. The copy of an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object however shares ownership with the object that it was copied from.

You can treat [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html "A builder class that can be used to construct an Animator wrapping a ValueAnimator implementation.") instances as disposable objects that are only needed until you call [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") on them. You can then store only the returned [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object, which can be started and completed multiple times as needed.

All functions beginning with "with..." are optional and can be used to affect the created [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...")'s behaviour by overriding defaults.

---

The documentation for this class was generated from the following file:

- juce\_animation/animation/[juce\_ValueAnimatorBuilder.h](juce__ValueAnimatorBuilder_8h.html)

|  |  |
| --- | --- |
| Public Types | |
| using | [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a) = std::function<void (float)> |
|  | The type of the value change callback. |
| using | [OnStartReturningValueChangedCallback](#ad44a3c3a90bc7b09ed08fdb65c0c195a) = std::function<[ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a)()> |
|  | The type of the on start callback. |
| using | [EasingFn](#a22ab4e067fb4d0bb1fa91f2c7d56200c) = std::function<float (float)> |
|  | The type of an optional easing function that can be passed to the [withEasing()](#a12e02f947c0cd4cd9a6126154cf75a00 "Supply a function that transforms the linear progression of time.") builder function. |

|  |  |
| --- | --- |
| Public Member Functions | |
| [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) | [withOnStartCallback](#a7652486a2ae710d9f4e2e152a2b30481) (std::function< void()> onStartCallback) const |
|  | Use this function to specify an optional on start callback. |
| [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) | [withValueChangedCallback](#ae352ed88dee557d6543e077e3a5ee534) ([ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a) valueChangedCallback) const |
|  | Use this function to specify an optional on change callback. |
| [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) | [withOnStartReturningValueChangedCallback](#ac49c074ffb1c61a8f22f54eedf781082) ([OnStartReturningValueChangedCallback](#ad44a3c3a90bc7b09ed08fdb65c0c195a) value) const |
|  | Use this function to specify an optional on start callback. |
| [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) | [withOnCompleteCallback](#a3a5ade882b7c4da22287e28d287b7218) (std::function< void()> value) const |
|  | Use this function to optionally specify an on complete callback. |
| [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) | [withDurationMs](#a5e05492adc46d6925644cee9db4c9bc8) (double durationMsIn) const |
|  | Use this function to specify the time it takes for the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to reach a progress of 1.0. |
| [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) | [withEasing](#a12e02f947c0cd4cd9a6126154cf75a00) ([EasingFn](#a22ab4e067fb4d0bb1fa91f2c7d56200c) fn) const |
|  | Supply a function that transforms the linear progression of time. |
| [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) | [runningInfinitely](#a361c10be7bc29b772777e84a1511334f) () const |
|  | This function specifies that the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") will keep running even after its progress > 1.0 and its on complete function will not be called until [Animator::complete()](classjuce_1_1Animator.html#af5c25bab5c67f253c68ca712cbe7c438 "Marks the Animator ready to be completed.") is called. |
| auto & | [getOnComplete](#a0991d443fc76b37c4e79d06236e3a853) () const |
|  | Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation. |
| auto & | [getOnStartWithValueChanged](#a40401e5940766f72496cfa8994596bbb) () const |
|  | Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation. |
| auto | [getDurationMs](#ac67534b0c9f7781c8b4487126fb28af2) () const |
|  | Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation. |
| auto | [isInfinitelyRunning](#a58c2fdd8554c068f650bf705c5d8badd) () const |
|  | Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation. |
| auto & | [getEasing](#a8b9f8aefca491a89842ff85dc76aba3d) () const |
|  | Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation. |
| [Animator](classjuce_1_1Animator.html) | [build](#a4933bc0f999cfe0ff02573f60de3a14f) () const & |
|  | The [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") function will instantiate a new underlying implementation with the specified parameters and return an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object referencing it. |
| [Animator](classjuce_1_1Animator.html) | [build](#a0776b2f0e7c69ddc02e07188ac8f1b07) () && |
|  | The [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") function will instantiate a new underlying implementation with the specified parameters and return an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object referencing it. |

## Member Typedef Documentation

## [◆](#ade98e87ce840aaef8c5cb21d66b6aa8a)ValueChangedCallback

|  |
| --- |
| using [juce::ValueAnimatorBuilder::ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a) = std::function<void (float)> |

The type of the value change callback.

The float parameter is related to the time parameter passed to [Animator::update()](classjuce_1_1Animator.html#ad480c6cd1bb01cd78067f9e7ae185d96 "Called periodically for active Animators by the AnimatorUpdater classes."). The update function is typically called by an [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."). The parameter will have a value of 0.0 during the first call of the value change callback, and it will reach 1.0 when the time passed equals the duration of the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build..."). This however can be changed if an [EasingFn](#a22ab4e067fb4d0bb1fa91f2c7d56200c "The type of an optional easing function that can be passed to the withEasing() builder function.") is also specified. Correctly written easing functions should preserve the 0.0 and 1.0 start and end values, but intermittent values can fall outside the range of [0.0, 1.0].

After a call with a progress value of 1.0, the on complete callback will be called and the updates will stop, unless the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") is infinitely running, in which case the progress will go beyond 1.0 and on complete will not be called until after [Animator::complete()](classjuce_1_1Animator.html#af5c25bab5c67f253c68ca712cbe7c438 "Marks the Animator ready to be completed.") has been called.

A value change callback is optional. If you want to use one, you need to create it inside your on start callback that you must pass to [withOnStartCallback()](#a7652486a2ae710d9f4e2e152a2b30481 "Use this function to specify an optional on start callback.").

See also
:   [withOnStartCallback](#a7652486a2ae710d9f4e2e152a2b30481 "Use this function to specify an optional on start callback."), [withDurationMs](#a5e05492adc46d6925644cee9db4c9bc8 "Use this function to specify the time it takes for the Animator to reach a progress of 1...."), [withEasing](#a12e02f947c0cd4cd9a6126154cf75a00 "Supply a function that transforms the linear progression of time."), [runningInfinitely](#a361c10be7bc29b772777e84a1511334f "This function specifies that the Animator will keep running even after its progress > 1....")

## [◆](#ad44a3c3a90bc7b09ed08fdb65c0c195a)OnStartReturningValueChangedCallback

|  |
| --- |
| using [juce::ValueAnimatorBuilder::OnStartReturningValueChangedCallback](#ad44a3c3a90bc7b09ed08fdb65c0c195a) = std::function<[ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a)()> |

The type of the on start callback.

It can be used to do any initialisation necessary at the start of an animation, then it must return a [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.").

The [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.") is called during every update of the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") after the on start callback and before the on complete callback.

The on start callback is called during the first update that the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") receives after [Animator::start()](classjuce_1_1Animator.html#a412bc29586fd5ec461fb1501cd6a96a3 "Marks the Animator ready for starting.") has been called. Immediately after the on start callback the first call to the value changed callback is made.

See also
:   [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.")

## [◆](#a22ab4e067fb4d0bb1fa91f2c7d56200c)EasingFn

|  |
| --- |
| using [juce::ValueAnimatorBuilder::EasingFn](#a22ab4e067fb4d0bb1fa91f2c7d56200c) = std::function<float (float)> |

The type of an optional easing function that can be passed to the [withEasing()](#a12e02f947c0cd4cd9a6126154cf75a00 "Supply a function that transforms the linear progression of time.") builder function.

If this function is specified it will be called with the progress value going from 0.0 to 1.0 (and beyond in case of an infinitely running [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...")), that would otherwise be passed directly to the value change callback. The return value is then passed to the on value change callback instead.

This function can be used to change the linear progression of the animation and create effects like rubber band like motion.

See also
:   [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.")

## Member Functions

## [◆](#a7652486a2ae710d9f4e2e152a2b30481)withOnStartCallback()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) juce::ValueAnimatorBuilder::withOnStartCallback | ( | std::function< void()> | *onStartCallback* | ) | const | | inlinenodiscard |

Use this function to specify an optional on start callback.

Alternatively you can use the withOnStartReturningValueChangedCallback function that allows you to return the [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.") from inside your on start callback.

You can only use either [withOnStartCallback()](#a7652486a2ae710d9f4e2e152a2b30481 "Use this function to specify an optional on start callback.") or [withOnStartReturningValueChangedCallback()](#ac49c074ffb1c61a8f22f54eedf781082 "Use this function to specify an optional on start callback.").

References [juce::NullCheckedInvocation::invoke()](structjuce_1_1NullCheckedInvocation.html#a055e0813a7e466f4dafe14bb668a0c67).

## [◆](#ae352ed88dee557d6543e077e3a5ee534)withValueChangedCallback()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) juce::ValueAnimatorBuilder::withValueChangedCallback | ( | [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a) | *valueChangedCallback* | ) | const | | inlinenodiscard |

Use this function to specify an optional on change callback.

Alternatively you can use the withOnStartReturningValueChangedCallback function that allows you to return the [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.") from inside your on start callback.

You can only use either withValueChangedCallback or withOnStartReturningValueChangedCallback.

See also
:   [OnStartReturningValueChangedCallback](#ad44a3c3a90bc7b09ed08fdb65c0c195a "The type of the on start callback.")

References [juce::NullCheckedInvocation::invoke()](structjuce_1_1NullCheckedInvocation.html#a055e0813a7e466f4dafe14bb668a0c67), and [x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e).

## [◆](#ac49c074ffb1c61a8f22f54eedf781082)withOnStartReturningValueChangedCallback()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) juce::ValueAnimatorBuilder::withOnStartReturningValueChangedCallback | ( | [OnStartReturningValueChangedCallback](#ad44a3c3a90bc7b09ed08fdb65c0c195a) | *value* | ) | const | | inlinenodiscard |

Use this function to specify an optional on start callback.

The return value of the provided function is a [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback."). This allows you to construct a new [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.") on every on start event, capturing state that is also constructed at the time of starting.

If you don't need to return a new [ValueChangedCallback](#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.") on every animation start, you can use the simpler variants withOnStartCallback and withValueChangedCallback. However you cannot use those functions together with this one.

See also
:   [OnStartReturningValueChangedCallback](#ad44a3c3a90bc7b09ed08fdb65c0c195a "The type of the on start callback."), [withOnStartCallback](#a7652486a2ae710d9f4e2e152a2b30481 "Use this function to specify an optional on start callback."), [withValueChangedCallback](#ae352ed88dee557d6543e077e3a5ee534 "Use this function to specify an optional on change callback.")

## [◆](#a3a5ade882b7c4da22287e28d287b7218)withOnCompleteCallback()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) juce::ValueAnimatorBuilder::withOnCompleteCallback | ( | std::function< void()> | *value* | ) | const | | inlinenodiscard |

Use this function to optionally specify an on complete callback.

This function will be called after the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") reached a progress value >= 1.0, or in the case of an infinitely running animation, if [Animator::complete()](classjuce_1_1Animator.html#af5c25bab5c67f253c68ca712cbe7c438 "Marks the Animator ready to be completed.") has been called.

## [◆](#a5e05492adc46d6925644cee9db4c9bc8)withDurationMs()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) juce::ValueAnimatorBuilder::withDurationMs | ( | double | *durationMsIn* | ) | const | | inlinenodiscard |

Use this function to specify the time it takes for the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") to reach a progress of 1.0.

The default value is 300 ms.

A progress of 1.0 will be reached after this time elapses even if the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") is infinitely running.

## [◆](#a12e02f947c0cd4cd9a6126154cf75a00)withEasing()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) juce::ValueAnimatorBuilder::withEasing | ( | [EasingFn](#a22ab4e067fb4d0bb1fa91f2c7d56200c) | *fn* | ) | const | | inlinenodiscard |

Supply a function that transforms the linear progression of time.

See also
:   [EasingFn](#a22ab4e067fb4d0bb1fa91f2c7d56200c "The type of an optional easing function that can be passed to the withEasing() builder function.")

## [◆](#a361c10be7bc29b772777e84a1511334f)runningInfinitely()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) juce::ValueAnimatorBuilder::runningInfinitely | ( |  | ) | const | | inlinenodiscard |

This function specifies that the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") will keep running even after its progress > 1.0 and its on complete function will not be called until [Animator::complete()](classjuce_1_1Animator.html#af5c25bab5c67f253c68ca712cbe7c438 "Marks the Animator ready to be completed.") is called.

## [◆](#a0991d443fc76b37c4e79d06236e3a853)getOnComplete()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto & juce::ValueAnimatorBuilder::getOnComplete | ( |  | ) | const | | inline |

Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation.

## [◆](#a40401e5940766f72496cfa8994596bbb)getOnStartWithValueChanged()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto & juce::ValueAnimatorBuilder::getOnStartWithValueChanged | ( |  | ) | const | | inline |

Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation.

## [◆](#ac67534b0c9f7781c8b4487126fb28af2)getDurationMs()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto juce::ValueAnimatorBuilder::getDurationMs | ( |  | ) | const | | inline |

Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation.

## [◆](#a58c2fdd8554c068f650bf705c5d8badd)isInfinitelyRunning()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto juce::ValueAnimatorBuilder::isInfinitelyRunning | ( |  | ) | const | | inline |

Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation.

## [◆](#a8b9f8aefca491a89842ff85dc76aba3d)getEasing()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto & juce::ValueAnimatorBuilder::getEasing | ( |  | ) | const | | inline |

Getter function used by the corresponding [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") implementation.

## [◆](#a4933bc0f999cfe0ff02573f60de3a14f)build() [1/2]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [Animator](classjuce_1_1Animator.html) juce::ValueAnimatorBuilder::build | ( |  | ) | const & |

The [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") function will instantiate a new underlying implementation with the specified parameters and return an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object referencing it.

Calling [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") multiple times will return unrelated [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") objects, that reference separate underlying implementation instances.

Referenced by [build()](#a0776b2f0e7c69ddc02e07188ac8f1b07).

## [◆](#a0776b2f0e7c69ddc02e07188ac8f1b07)build() [2/2]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [Animator](classjuce_1_1Animator.html) juce::ValueAnimatorBuilder::build | ( |  | ) | && |

The [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") function will instantiate a new underlying implementation with the specified parameters and return an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") object referencing it.

Calling [build()](#a4933bc0f999cfe0ff02573f60de3a14f "The build() function will instantiate a new underlying implementation with the specified parameters a...") multiple times will return unrelated [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") objects, that reference separate underlying implementation instances.

This overload will be called on rvalue handles.

References [build()](#a4933bc0f999cfe0ff02573f60de3a14f).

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