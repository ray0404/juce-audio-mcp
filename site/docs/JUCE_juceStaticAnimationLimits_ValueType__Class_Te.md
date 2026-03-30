- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1StaticAnimationLimits-members.html)

juce::StaticAnimationLimits< ValueType > Class Template Reference

## Detailed Description

template<typename ValueType>  
class juce::StaticAnimationLimits< ValueType >

Helper class for using linear interpolation between a begin and an end value.

The ValueType could be any numerical type, or a std::tuple containing numerical types. This class is mainly intended to be used with the latter.

This way you can interpolate multiple values by supplying a single float value, which you can access in an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...")'s value change callback.

E.g.

const auto boundsToTuple = [] (auto b)

{

return std::make\_tuple (b.getX(), b.getY(), b.getWidth(), b.getHeight());

};

const auto [begin](namespacejuce.html#af34431f7bddb013e26aa5d927bb3f3dc) = boundsToTuple (component.getBoundsInParent());

const auto [end](namespacejuce.html#a5050fe52825e9808a414c41cb63f203d) = boundsToTuple (targetBounds);

const auto limits = [makeAnimationLimits](namespacejuce.html#a6297e7da153f261d1ddfc6ea7461116f) ([begin](namespacejuce.html#af34431f7bddb013e26aa5d927bb3f3dc), [end](namespacejuce.html#a5050fe52825e9808a414c41cb63f203d));

// This is the value change callback of an Animator, where you will transition a Component from

// one bounds to the next. See the AnimatorsDemo for a more detailed example.

const auto [valueChanged](namespacejuce.html#a70b306a3a4dafb4b6dfd08a82d8cda1ba0e58a4fa4b8e6bc7353a97f4761f776f) = [&component, limits] (auto v)

{

const auto [[x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e), [y](juce__UnityPluginInterface_8h.html#ae9ace15db486f33243a35ce689893fd9), [w](juce__UnityPluginInterface_8h.html#a9c08bc30636cc52269cf06d61cf5d4e8), [h](juce__UnityPluginInterface_8h.html#a2ee4d4f298ba1bf1bc2f45c681c40ca3)] = limits.lerp (v);

component.setBounds ([x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e), [y](juce__UnityPluginInterface_8h.html#ae9ace15db486f33243a35ce689893fd9), [w](juce__UnityPluginInterface_8h.html#a9c08bc30636cc52269cf06d61cf5d4e8), [h](juce__UnityPluginInterface_8h.html#a2ee4d4f298ba1bf1bc2f45c681c40ca3));

};

[h](juce__UnityPluginInterface_8h.html#a2ee4d4f298ba1bf1bc2f45c681c40ca3)

void int int h

**Definition** juce\_UnityPluginInterface.h:195

[w](juce__UnityPluginInterface_8h.html#a9c08bc30636cc52269cf06d61cf5d4e8)

void int w

**Definition** juce\_UnityPluginInterface.h:195

[x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e)

float x

**Definition** juce\_UnityPluginInterface.h:197

[y](juce__UnityPluginInterface_8h.html#ae9ace15db486f33243a35ce689893fd9)

float float y

**Definition** juce\_UnityPluginInterface.h:197

[juce::end](namespacejuce.html#a5050fe52825e9808a414c41cb63f203d)

RangedDirectoryIterator end(const RangedDirectoryIterator &)

Returns a default-constructed sentinel value.

**Definition** juce\_RangedDirectoryIterator.h:195

[juce::makeAnimationLimits](namespacejuce.html#a6297e7da153f261d1ddfc6ea7461116f)

StaticAnimationLimits< ValueType > makeAnimationLimits(const ValueType &end)

Creates an instance of StaticAnimationLimits, deducing ValueType from the function argument.

**Definition** juce\_StaticAnimationLimits.h:117

[juce::AccessibilityEvent::valueChanged](namespacejuce.html#a70b306a3a4dafb4b6dfd08a82d8cda1ba0e58a4fa4b8e6bc7353a97f4761f776f)

@ valueChanged

Indicates that the UI element's value has changed.

**Definition** juce\_AccessibilityEvent.h:53

[juce::begin](namespacejuce.html#af34431f7bddb013e26aa5d927bb3f3dc)

RangedDirectoryIterator begin(const RangedDirectoryIterator &it)

Returns the iterator that was passed in.

**Definition** juce\_RangedDirectoryIterator.h:190

See also
:   [ValueAnimatorBuilder::ValueChangedCallback](classjuce_1_1ValueAnimatorBuilder.html#ade98e87ce840aaef8c5cb21d66b6aa8a "The type of the value change callback.")

---

The documentation for this class was generated from the following file:

- juce\_animation/animation/[juce\_StaticAnimationLimits.h](juce__StaticAnimationLimits_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [StaticAnimationLimits](#a3cd18c7328e1481551494be2564b1574) (const ValueType &endIn) |
|  | Constructor. |
|  | [StaticAnimationLimits](#af960abe55d789443dae6daffc96e3b10) (const ValueType &beginIn, const ValueType &endIn) |
|  | Constructor. |
| ValueType | [operator()](#a010d574a9b2a28d1f2d37bd4bd1533f6) (float value) const |
|  | Evaluation operator. |
| ValueType | [lerp](#a3d7c4416f642c568801f98605063226e) (float value) const |
|  | Returns a value that is a linear interpolation of the beginning and end state. |

## Constructors and Destructors

## [◆](#a3cd18c7328e1481551494be2564b1574)StaticAnimationLimits() [1/2]

template<typename ValueType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [juce::StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType >::StaticAnimationLimits | ( | const ValueType & | *endIn* | ) |  | | inlineexplicit |

Constructor.

You can use it to interpolate between a 0 initialised numerical value or tuple and the provided end state.

References [StaticAnimationLimits()](#a3cd18c7328e1481551494be2564b1574).

Referenced by [StaticAnimationLimits()](#a3cd18c7328e1481551494be2564b1574).

## [◆](#af960abe55d789443dae6daffc96e3b10)StaticAnimationLimits() [2/2]

template<typename ValueType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [juce::StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType >::StaticAnimationLimits | ( | const ValueType & | *beginIn*, | |  |  | const ValueType & | *endIn* ) | | inline |

Constructor.

Creates an object that will interpolate between the two provided beginning and end states. The ValueType can be a numerical type or a std::tuple containing numerical types.

## Member Functions

## [◆](#a010d574a9b2a28d1f2d37bd4bd1533f6)operator()()

template<typename ValueType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | ValueType [juce::StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType >::operator() | ( | float | *value* | ) | const | | inline |

Evaluation operator.

Returns a value that is a linear interpolation of the beginning and end state. It's a shorthand for the [lerp()](#a3d7c4416f642c568801f98605063226e "Returns a value that is a linear interpolation of the beginning and end state.") function.

References [lerp()](#a3d7c4416f642c568801f98605063226e).

## [◆](#a3d7c4416f642c568801f98605063226e)lerp()

template<typename ValueType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | ValueType [juce::StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType >::lerp | ( | float | *value* | ) | const | | inline |

Returns a value that is a linear interpolation of the beginning and end state.

Referenced by [operator()()](#a010d574a9b2a28d1f2d37bd4bd1533f6).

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