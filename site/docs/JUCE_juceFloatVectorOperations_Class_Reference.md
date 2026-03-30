- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [FloatVectorOperations](classjuce_1_1FloatVectorOperations.html)

[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1FloatVectorOperations-members.html)

juce::FloatVectorOperations Class Reference

## Detailed Description

A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD instructions where possible and providing all methods from [FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html "A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD i...").

See also
:   [FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html "A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD i...")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/buffers/[juce\_FloatVectorOperations.h](juce__FloatVectorOperations_8h.html)

Inherits detail::NameForwarder< FloatVectorOperationsBase< float, int >, FloatVectorOperationsBase< float, size\_t >, FloatVectorOperationsBase< double, int >, FloatVectorOperationsBase< double, size\_t > >.

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [convertFixedToFloat](#a0e3f958e816bce2c3ad741dd778001d1) (float \*dest, const int \*src, float multiplier, int num) noexcept |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [convertFixedToFloat](#acce5cefbde10215f1e5ff97146ed0589) (float \*dest, const int \*src, float multiplier, size\_t num) noexcept |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [enableFlushToZeroMode](#a7273f995420d742631d3b824714507e1) (bool shouldEnable) noexcept |
|  | This method enables or disables the SSE/NEON flush-to-zero mode. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [disableDenormalisedNumberSupport](#afe6791efe315b66439ef80af958541f1) (bool shouldDisable=true) noexcept |
|  | On Intel CPUs, this method enables the SSE flush-to-zero and denormalised-are-zero modes. |
| static bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [areDenormalsDisabled](#a9f04fc228ec47bc5c7af720d14032484) () noexcept |
|  | This method returns true if denormals are currently disabled. |

## Member Functions

## [◆](#a0e3f958e816bce2c3ad741dd778001d1)convertFixedToFloat() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::FloatVectorOperations::convertFixedToFloat | ( | float \* | *dest*, | |  |  | const int \* | *src*, | |  |  | float | *multiplier*, | |  |  | int | *num* ) | | staticnoexcept |

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#acce5cefbde10215f1e5ff97146ed0589)convertFixedToFloat() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::FloatVectorOperations::convertFixedToFloat | ( | float \* | *dest*, | |  |  | const int \* | *src*, | |  |  | float | *multiplier*, | |  |  | size\_t | *num* ) | | staticnoexcept |

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a7273f995420d742631d3b824714507e1)enableFlushToZeroMode()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::FloatVectorOperations::enableFlushToZeroMode | ( | bool | *shouldEnable* | ) |  | | staticnoexcept |

This method enables or disables the SSE/NEON flush-to-zero mode.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#afe6791efe315b66439ef80af958541f1)disableDenormalisedNumberSupport()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::FloatVectorOperations::disableDenormalisedNumberSupport | ( | bool | *shouldDisable* = true | ) |  | | staticnoexcept |

On Intel CPUs, this method enables the SSE flush-to-zero and denormalised-are-zero modes.

This effectively sets the DAZ and FZ bits of the MXCSR register. On arm CPUs this will enable flush to zero mode. It's a convenient thing to call before audio processing code where you really want to avoid denormalisation performance hits.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a9f04fc228ec47bc5c7af720d14032484)areDenormalsDisabled()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::FloatVectorOperations::areDenormalsDisabled | ( |  | ) |  | | staticnoexcept |

This method returns true if denormals are currently disabled.

References [areDenormalsDisabled()](#a9f04fc228ec47bc5c7af720d14032484), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [areDenormalsDisabled()](#a9f04fc228ec47bc5c7af720d14032484).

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