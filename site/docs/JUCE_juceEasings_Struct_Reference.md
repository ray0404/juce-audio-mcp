- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [Easings](structjuce_1_1Easings.html)

[Static Public Member Functions](#pub-static-methods) |
[List of all members](structjuce_1_1Easings-members.html)

juce::Easings Struct Reference

## Detailed Description

Holds a number of easing functions that you can pass into [ValueAnimatorBuilder::withEasing](classjuce_1_1ValueAnimatorBuilder.html#a12e02f947c0cd4cd9a6126154cf75a00 "Supply a function that transforms the linear progression of time.") to transform the linear progression of animations.

Using [createSpring()](#ad4d0a1d744f0ddbfb119ae4bb72601c4 "Returns an easing function that behaves like a spring with a weight attached.") for example would transform a rigid movement into one that is reminiscent of a weight attached to a spring.

For examples of all the easing functions see the AnimationEasingDemo in the DemoRunner.

---

The documentation for this struct was generated from the following file:

- juce\_animation/animation/[juce\_Easings.h](juce__Easings_8h.html)

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static std::function< float(float)> | [createCubicBezier](#aca172452bdea7b034f8d1500c24e5954) (float x1, float y1, float x2, float y2) |
|  | Returns a cubic Bezier function with the control points (x1, y1), (x2, y2). |
| static std::function< float(float)> | [createCubicBezier](#a4d61167c1f40825b4e90ebf6780efe99) ([Point](classjuce_1_1Point.html)< float > controlPoint1, [Point](classjuce_1_1Point.html)< float > controlPoint2) |
|  | Returns a cubic Bezier function with two control points. |
| static std::function< float(float)> | [createEase](#a97a7fd73a59d7d62cbbb86183e1cad68) () |
|  | Returns the easing function createCubicBezier (0.25f, 0.1f, 0.25f, 1.0f). |
| static std::function< float(float)> | [createEaseIn](#a56b0aa61d2c189a3fa1a0653bd84eccf) () |
|  | Returns the easing function createCubicBezier (0.42f, 0.0f, 1.0f, 1.0f). |
| static std::function< float(float)> | [createEaseOut](#a3445eb7032f5d0eed237f6bf1cae1653) () |
|  | Returns the easing function createCubicBezier (0.0f, 0.0f, 0.58f, 1.0f). |
| static std::function< float(float)> | [createEaseOutBack](#af38e03f9ab04d3851872782a1a93a161) () |
|  | Returns the easing function createCubicBezier (0.34f, 1.56f, 0.64f, 1.0f). |
| static std::function< float(float)> | [createEaseInOut](#a11b2281b4cdd07c2ee2a0e96fa9e1eda) () |
|  | Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f). |
| static std::function< float(float)> | [createEaseInOutCubic](#a646700fc052d54fa0ebbdc2a5c9d0b7e) () |
|  | Returns the easing function createCubicBezier (0.65f, 0.0f, 0.35f, 1.0f). |
| static std::function< float(float)> | [createLinear](#a469883856b28f75f1c4a1f5804094f51) () |
|  | Returns an easing function with a constant rate of interpolation, with no change in the rate of progress throughout the duration (that is, no acceleration or deceleration). |
| static std::function< float(float)> | [createSpring](#ad4d0a1d744f0ddbfb119ae4bb72601c4) (const [SpringEasingOptions](classjuce_1_1SpringEasingOptions.html) &options={}) |
|  | Returns an easing function that behaves like a spring with a weight attached. |
| static std::function< float(float)> | [createBounce](#a5fb836fe6e393e2cbbd1cc9412ecf453) (int numBounces=3) |
|  | Returns an easing function that behaves like a bouncy ball dropped on the ground. |
| static std::function< float(float)> | [createOnOffRamp](#a8ee067929df0a5617219e075bf440405) () |
|  | Returns an easing function that reaches 1.0f when the input value is 0.5f, before returning to 0.0f when the input values reaches 1.0f. |

## Member Functions

## [◆](#aca172452bdea7b034f8d1500c24e5954)createCubicBezier() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createCubicBezier | ( | float | *x1*, | |  |  | float | *y1*, | |  |  | float | *x2*, | |  |  | float | *y2* ) | | static |

Returns a cubic Bezier function with the control points (x1, y1), (x2, y2).

These points are the two middle points of a cubic Bezier function's four control points, the first and last being (0, 0), and (1, 1).

## [◆](#a4d61167c1f40825b4e90ebf6780efe99)createCubicBezier() [2/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createCubicBezier | ( | [Point](classjuce_1_1Point.html)< float > | *controlPoint1*, | |  |  | [Point](classjuce_1_1Point.html)< float > | *controlPoint2* ) | | static |

Returns a cubic Bezier function with two control points.

These points are the two middle points of a cubic Bezier function's four control points, the first and last being (0, 0), and (1, 1).

## [◆](#a97a7fd73a59d7d62cbbb86183e1cad68)createEase()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createEase | ( |  | ) |  | | static |

Returns the easing function createCubicBezier (0.25f, 0.1f, 0.25f, 1.0f).

This indicates that the interpolation starts slowly, accelerates sharply, and then slows gradually towards the end. It is similar to [createEaseInOut()](#a11b2281b4cdd07c2ee2a0e96fa9e1eda "Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f)."), though it accelerates more sharply at the beginning.

This is equivalent to using the "ease" keyword when specifying a timing-function in CSS.

This is the default easing used by the [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html "A builder class that can be used to construct an Animator wrapping a ValueAnimator implementation.") class if no other easing function is specified.

See also
:   [createCubicBezier](#aca172452bdea7b034f8d1500c24e5954 "Returns a cubic Bezier function with the control points (x1, y1), (x2, y2)."), [createEaseIn](#a56b0aa61d2c189a3fa1a0653bd84eccf "Returns the easing function createCubicBezier (0.42f, 0.0f, 1.0f, 1.0f)."), [createEaseOut](#a3445eb7032f5d0eed237f6bf1cae1653 "Returns the easing function createCubicBezier (0.0f, 0.0f, 0.58f, 1.0f)."), [createEaseInOut](#a11b2281b4cdd07c2ee2a0e96fa9e1eda "Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f).")

## [◆](#a56b0aa61d2c189a3fa1a0653bd84eccf)createEaseIn()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createEaseIn | ( |  | ) |  | | static |

Returns the easing function createCubicBezier (0.42f, 0.0f, 1.0f, 1.0f).

This indicates that the interpolation starts slowly, then progressively speeds up until the end, at which point it stops abruptly.

This is equivalent to using the "ease-in" keyword when specifying a timing-function in CSS.

See also
:   [createCubicBezier](#aca172452bdea7b034f8d1500c24e5954 "Returns a cubic Bezier function with the control points (x1, y1), (x2, y2)."), [createEase](#a97a7fd73a59d7d62cbbb86183e1cad68 "Returns the easing function createCubicBezier (0.25f, 0.1f, 0.25f, 1.0f)."), [createEaseOut](#a3445eb7032f5d0eed237f6bf1cae1653 "Returns the easing function createCubicBezier (0.0f, 0.0f, 0.58f, 1.0f)."), [createEaseInOut](#a11b2281b4cdd07c2ee2a0e96fa9e1eda "Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f).")

## [◆](#a3445eb7032f5d0eed237f6bf1cae1653)createEaseOut()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createEaseOut | ( |  | ) |  | | static |

Returns the easing function createCubicBezier (0.0f, 0.0f, 0.58f, 1.0f).

This indicates that the interpolation starts abruptly and then progressively slows down towards the end.

This is equivalent to using the "ease-out" keyword when specifying a timing-function in CSS.

See also
:   [createCubicBezier](#aca172452bdea7b034f8d1500c24e5954 "Returns a cubic Bezier function with the control points (x1, y1), (x2, y2)."), [createEase](#a97a7fd73a59d7d62cbbb86183e1cad68 "Returns the easing function createCubicBezier (0.25f, 0.1f, 0.25f, 1.0f)."), [createEaseIn](#a56b0aa61d2c189a3fa1a0653bd84eccf "Returns the easing function createCubicBezier (0.42f, 0.0f, 1.0f, 1.0f)."), [createEaseInOut](#a11b2281b4cdd07c2ee2a0e96fa9e1eda "Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f)."), [createEaseOutBack](#af38e03f9ab04d3851872782a1a93a161 "Returns the easing function createCubicBezier (0.34f, 1.56f, 0.64f, 1.0f).")

## [◆](#af38e03f9ab04d3851872782a1a93a161)createEaseOutBack()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createEaseOutBack | ( |  | ) |  | | static |

Returns the easing function createCubicBezier (0.34f, 1.56f, 0.64f, 1.0f).

This indicates that the interpolation starts abruptly, quickly decelerating before overshooting the target value by approximately 10% and changing direction to slowly head back towards the target value.

Like [createSpring()](#ad4d0a1d744f0ddbfb119ae4bb72601c4 "Returns an easing function that behaves like a spring with a weight attached.") this will overshoot causing it to return float values exceeding 1.0f.

This is equivalent to easeOutBack as specified on <https://easings.net/#easeOutBack>.

See also
:   [createCubicBezier](#aca172452bdea7b034f8d1500c24e5954 "Returns a cubic Bezier function with the control points (x1, y1), (x2, y2)."), [createEaseOutBack](#af38e03f9ab04d3851872782a1a93a161 "Returns the easing function createCubicBezier (0.34f, 1.56f, 0.64f, 1.0f)."), [createSpring](#ad4d0a1d744f0ddbfb119ae4bb72601c4 "Returns an easing function that behaves like a spring with a weight attached.")

## [◆](#a11b2281b4cdd07c2ee2a0e96fa9e1eda)createEaseInOut()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createEaseInOut | ( |  | ) |  | | static |

Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f).

This indicates that the interpolation starts slowly, speeds up, and then slows down towards the end. At the beginning, it behaves like [createEaseIn()](#a56b0aa61d2c189a3fa1a0653bd84eccf "Returns the easing function createCubicBezier (0.42f, 0.0f, 1.0f, 1.0f)."); at the end, it behaves like [createEaseOut()](#a3445eb7032f5d0eed237f6bf1cae1653 "Returns the easing function createCubicBezier (0.0f, 0.0f, 0.58f, 1.0f).").

This is equivalent to using the "ease-in-out" keyword when specifying a timing-function in CSS.

See also
:   [createCubicBezier](#aca172452bdea7b034f8d1500c24e5954 "Returns a cubic Bezier function with the control points (x1, y1), (x2, y2)."), [createEase](#a97a7fd73a59d7d62cbbb86183e1cad68 "Returns the easing function createCubicBezier (0.25f, 0.1f, 0.25f, 1.0f)."), [createEaseIn](#a56b0aa61d2c189a3fa1a0653bd84eccf "Returns the easing function createCubicBezier (0.42f, 0.0f, 1.0f, 1.0f)."), [createEaseInOut](#a11b2281b4cdd07c2ee2a0e96fa9e1eda "Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f).")

## [◆](#a646700fc052d54fa0ebbdc2a5c9d0b7e)createEaseInOutCubic()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createEaseInOutCubic | ( |  | ) |  | | static |

Returns the easing function createCubicBezier (0.65f, 0.0f, 0.35f, 1.0f).

This indicates that the interpolation starts slowly, speeds up, and then slows down towards the end. It behaves similar to [createEaseInOut()](#a11b2281b4cdd07c2ee2a0e96fa9e1eda "Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f).") but is more exaggerated and has a more symmetrical curve.

This is equivalent to easeInOutCubic as specified on <https://easings.net/#easeInOutCubic>.

See also
:   [createCubicBezier](#aca172452bdea7b034f8d1500c24e5954 "Returns a cubic Bezier function with the control points (x1, y1), (x2, y2)."), [createEaseInOut](#a11b2281b4cdd07c2ee2a0e96fa9e1eda "Returns the easing function createCubicBezier (0.42f, 0.0f, 0.58f, 1.0f).")

## [◆](#a469883856b28f75f1c4a1f5804094f51)createLinear()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createLinear | ( |  | ) |  | | static |

Returns an easing function with a constant rate of interpolation, with no change in the rate of progress throughout the duration (that is, no acceleration or deceleration).

## [◆](#ad4d0a1d744f0ddbfb119ae4bb72601c4)createSpring()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createSpring | ( | const [SpringEasingOptions](classjuce_1_1SpringEasingOptions.html) & | *options* = {} | ) |  | | static |

Returns an easing function that behaves like a spring with a weight attached.

Like [createEaseOutBack()](#af38e03f9ab04d3851872782a1a93a161 "Returns the easing function createCubicBezier (0.34f, 1.56f, 0.64f, 1.0f).") this might overshoot causing it to return float values exceeding 1.0f.

See also
:   [createEaseOutBack](#af38e03f9ab04d3851872782a1a93a161 "Returns the easing function createCubicBezier (0.34f, 1.56f, 0.64f, 1.0f).")

## [◆](#a5fb836fe6e393e2cbbd1cc9412ecf453)createBounce()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createBounce | ( | int | *numBounces* = 3 | ) |  | | static |

Returns an easing function that behaves like a bouncy ball dropped on the ground.

The function will bounce numBounces times on the input range of [0, 1] before coming to stop, each bounce is less pronounced than the previous.

This is equivalent to easeInOutCubic as specified on <https://easings.net/#easeOutBounce>.

## [◆](#a8ee067929df0a5617219e075bf440405)createOnOffRamp()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | std::function< float(float)> juce::Easings::createOnOffRamp | ( |  | ) |  | | static |

Returns an easing function that reaches 1.0f when the input value is 0.5f, before returning to 0.0f when the input values reaches 1.0f.

This is useful for making a repeating pulsation.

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