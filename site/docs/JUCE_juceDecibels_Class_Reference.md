- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [Decibels](classjuce_1_1Decibels.html)

[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1Decibels-members.html)

juce::Decibels Class Reference

## Detailed Description

This class contains some helpful static methods for dealing with decibel values.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/utilities/[juce\_Decibels.h](juce__Decibels_8h.html)

|  |  |
| --- | --- |
| Static Public Member Functions | |
| template<typename Type> | |
| static Type | [decibelsToGain](#a839684f8866c39d72df9608688d98c7f) (Type decibels, Type minusInfinityDb=Type(defaultMinusInfinitydB)) |
|  | Converts a dBFS value to its equivalent gain level. |
| template<typename Type> | |
| static Type | [gainToDecibels](#a9fabd8310cb49244128bbb51f92fbacb) (Type gain, Type minusInfinityDb=Type(defaultMinusInfinitydB)) |
|  | Converts a gain level into a dBFS value. |
| template<typename Type> | |
| static Type | [gainWithLowerBound](#a0629c07c3479369a2c160960149af0f2) (Type gain, Type lowerBoundDb) |
|  | Restricts a gain value based on a lower bound specified in dBFS. |
| template<typename Type> | |
| static [String](classjuce_1_1String.html) | [toString](#ae1714704b1f64c9777160a18850653b7) (Type decibels, int decimalPlaces=2, Type minusInfinityDb=Type(defaultMinusInfinitydB), bool shouldIncludeSuffix=true, [StringRef](classjuce_1_1StringRef.html) customMinusInfinityString={}) |
|  | Converts a decibel reading to a string. |

## Member Functions

## [◆](#a839684f8866c39d72df9608688d98c7f)decibelsToGain()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::Decibels::decibelsToGain | ( | Type | *decibels*, | |  |  | Type | *minusInfinityDb* = Type (defaultMinusInfinitydB) ) | | inlinestatic |

Converts a dBFS value to its equivalent gain level.

A gain of 1.0 = 0 dB, and lower gains map onto negative decibel values. Any decibel value lower than minusInfinityDb will return a gain of 0.

Referenced by [gainWithLowerBound()](#a0629c07c3479369a2c160960149af0f2), [juce::dsp::Gain< FloatType >::setGainDecibels()](classjuce_1_1dsp_1_1Gain.html#adfa1484b148de8d2cb9361a1163ff453), and [juce::dsp::LogRampedValue< FloatType >::setLogParameters()](classjuce_1_1dsp_1_1LogRampedValue.html#a4d0c718f7b5353d8269062164f5612bd).

## [◆](#a9fabd8310cb49244128bbb51f92fbacb)gainToDecibels()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::Decibels::gainToDecibels | ( | Type | *gain*, | |  |  | Type | *minusInfinityDb* = Type (defaultMinusInfinitydB) ) | | inlinestatic |

Converts a gain level into a dBFS value.

A gain of 1.0 = 0 dB, and lower gains map onto negative decibel values. If the gain is 0 (or negative), then the method will return the value provided as minusInfinityDb.

References [juce::jmax()](namespacejuce.html#a50060cafc2432519b7611476410dbe22).

Referenced by [juce::dsp::Gain< FloatType >::getGainDecibels()](classjuce_1_1dsp_1_1Gain.html#a1889c4fd7629f3f4fdfa80a2885cf626).

## [◆](#a0629c07c3479369a2c160960149af0f2)gainWithLowerBound()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::Decibels::gainWithLowerBound | ( | Type | *gain*, | |  |  | Type | *lowerBoundDb* ) | | inlinestatic |

Restricts a gain value based on a lower bound specified in dBFS.

This is useful if you want to make sure a gain value never reaches zero.

References [decibelsToGain()](#a839684f8866c39d72df9608688d98c7f), [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a), and [juce::jmax()](namespacejuce.html#a50060cafc2432519b7611476410dbe22).

## [◆](#ae1714704b1f64c9777160a18850653b7)toString()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::Decibels::toString | ( | Type | *decibels*, | |  |  | int | *decimalPlaces* = 2, | |  |  | Type | *minusInfinityDb* = Type (defaultMinusInfinitydB), | |  |  | bool | *shouldIncludeSuffix* = true, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *customMinusInfinityString* = {} ) | | inlinestatic |

Converts a decibel reading to a string.

By default the returned string will have the 'dB' suffix added, but this can be removed by setting the shouldIncludeSuffix argument to false. If a customMinusInfinityString argument is provided this will be returned if the value is lower than minusInfinityDb, otherwise the return value will be "-INF".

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