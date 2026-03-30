- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)

[Static Public Member Functions](#pub-static-methods) |
[List of all members](structjuce_1_1FloatVectorOperationsBase-members.html)

juce::FloatVectorOperationsBase< FloatType, CountType > Struct Template Reference

## Detailed Description

template<typename FloatType, typename CountType>  
struct juce::FloatVectorOperationsBase< FloatType, CountType >

A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD instructions where possible, usually accessed from the [FloatVectorOperations](classjuce_1_1FloatVectorOperations.html "A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD i...") class.

float data[64];

// The following two function calls are equivalent:

[FloatVectorOperationsBase<float, int>::clear](#a9daf557f630dec361111be94aaf26f7a) (data, 64);

FloatVectorOperations::clear (data, 64);

[juce::FloatVectorOperationsBase::clear](#a9daf557f630dec361111be94aaf26f7a)

static void JUCE\_CALLTYPE clear(FloatType \*dest, CountType numValues) noexcept

Clears a vector of floating point numbers.

See also
:   [FloatVectorOperations](classjuce_1_1FloatVectorOperations.html "A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD i...")

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/buffers/[juce\_FloatVectorOperations.h](juce__FloatVectorOperations_8h.html)

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [clear](#a9daf557f630dec361111be94aaf26f7a) (FloatType \*dest, CountType numValues) noexcept |
|  | Clears a vector of floating point numbers. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [fill](#a8b25476f92bb014e1e51c075091de7bf) (FloatType \*dest, FloatType valueToFill, CountType numValues) noexcept |
|  | Copies a repeated value into a vector of floating point numbers. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [copy](#a53304c392020bfebdcfca0fb65ba8e5d) (FloatType \*dest, const FloatType \*src, CountType numValues) noexcept |
|  | Copies a vector of floating point numbers. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [copyWithMultiply](#a5fe13907c13bce8c94e7ddfa2c36c9b4) (FloatType \*dest, const FloatType \*src, FloatType multiplier, CountType numValues) noexcept |
|  | Copies a vector of floating point numbers, multiplying each value by a given multiplier. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [add](#ae73b71c650991dac1a60f54744775704) (FloatType \*dest, FloatType amountToAdd, CountType numValues) noexcept |
|  | Adds a fixed value to the dest values. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [add](#a9994885d5c79245b17d9e150b2079b9a) (FloatType \*dest, const FloatType \*src, FloatType amount, CountType numValues) noexcept |
|  | Adds a fixed value to each src value and stores it in the dest array. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [add](#aa57cfe5e8d4f1cd8dd30129c4dab0e47) (FloatType \*dest, const FloatType \*src, CountType numValues) noexcept |
|  | Adds each src value to the corresponding dest value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [add](#a3a8196c92e35e999d5b57ba915af73a9) (FloatType \*dest, const FloatType \*src1, const FloatType \*src2, CountType num) noexcept |
|  | Adds each src1 value to the corresponding src2 value and stores the result in the dest array. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [subtract](#a8e209b3dffa3381dbfd45c899872cb32) (FloatType \*dest, const FloatType \*src, CountType numValues) noexcept |
|  | Subtracts the src values from the dest values. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [subtract](#aa4cb93c2bd23d33b05938094e8479a0d) (FloatType \*dest, const FloatType \*src1, const FloatType \*src2, CountType num) noexcept |
|  | Subtracts each src2 value from the corresponding src1 value and stores the result in the dest array. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [addWithMultiply](#afc6a0bfbc5825264838da1e9ebebaee3) (FloatType \*dest, const FloatType \*src, FloatType multiplier, CountType numValues) noexcept |
|  | Multiplies each src value by the given multiplier, then adds it to the dest value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [addWithMultiply](#aa367ad907aa2729f4dc528194bd99a0f) (FloatType \*dest, const FloatType \*src1, const FloatType \*src2, CountType num) noexcept |
|  | Multiplies each src1 value by the corresponding src2 value, then adds it to the dest value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [subtractWithMultiply](#a6013938db4b1bb6e011eace52d080657) (FloatType \*dest, const FloatType \*src, FloatType multiplier, CountType numValues) noexcept |
|  | Multiplies each src value by the given multiplier, then subtracts it from the dest value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [subtractWithMultiply](#a202c65ecaeda8a0319caaff5d617873e) (FloatType \*dest, const FloatType \*src1, const FloatType \*src2, CountType num) noexcept |
|  | Multiplies each src1 value by the corresponding src2 value, then subtracts it from the dest value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [multiply](#adc8e28d67ccfb5a8bd6e45722676dc47) (FloatType \*dest, const FloatType \*src, CountType numValues) noexcept |
|  | Multiplies the dest values by the src values. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [multiply](#a223565d4ed2162d2073980a800b65b6d) (FloatType \*dest, const FloatType \*src1, const FloatType \*src2, CountType numValues) noexcept |
|  | Multiplies each src1 value by the corresponding src2 value, then stores it in the dest array. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [multiply](#a91e9e841d62fd6228751974374a914eb) (FloatType \*dest, FloatType multiplier, CountType numValues) noexcept |
|  | Multiplies each of the dest values by a fixed multiplier. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [multiply](#a9f29d82f26fcd9545e57fbd611767b1e) (FloatType \*dest, const FloatType \*src, FloatType multiplier, CountType num) noexcept |
|  | Multiplies each of the src values by a fixed multiplier and stores the result in the dest array. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [negate](#a3fe6793adf6acb26d0d441d33d3d01ba) (FloatType \*dest, const FloatType \*src, CountType numValues) noexcept |
|  | Copies the src vector to dest, negating each value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [abs](#a86c649a5ff797c37a4beea736e4d26b5) (FloatType \*dest, const FloatType \*src, CountType numValues) noexcept |
|  | Copies the src vector to dest, taking the absolute of each value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [min](#a44a8c8b255e4e56662a0f78692eb8dbb) (FloatType \*dest, const FloatType \*src, FloatType comp, CountType num) noexcept |
|  | Each element of dest will be the minimum of the corresponding element of the src array and the given comp value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [min](#a7413cec87ee08337a043534e73c3773c) (FloatType \*dest, const FloatType \*src1, const FloatType \*src2, CountType num) noexcept |
|  | Each element of dest will be the minimum of the corresponding src1 and src2 values. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [max](#acc993ba162cfb659c3cfe4392bbc42f8) (FloatType \*dest, const FloatType \*src, FloatType comp, CountType num) noexcept |
|  | Each element of dest will be the maximum of the corresponding element of the src array and the given comp value. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [max](#a33b54557d7f22e992316b348aa99b818) (FloatType \*dest, const FloatType \*src1, const FloatType \*src2, CountType num) noexcept |
|  | Each element of dest will be the maximum of the corresponding src1 and src2 values. |
| static void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [clip](#ab2481c18dbeefedd10cfe46953f68346) (FloatType \*dest, const FloatType \*src, FloatType low, FloatType high, CountType num) noexcept |
|  | Each element of dest is calculated by hard clipping the corresponding src element so that it is in the range specified by the arguments low and high. |
| static [Range](classjuce_1_1Range.html)< FloatType > [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [findMinAndMax](#a5728f64836dff34263bb633bc5167021) (const FloatType \*src, CountType numValues) noexcept |
|  | Finds the minimum and maximum values in the given array. |
| static FloatType [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [findMinimum](#a3574502d4d0db9a2343be75d92ad4209) (const FloatType \*src, CountType numValues) noexcept |
|  | Finds the minimum value in the given array. |
| static FloatType [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [findMaximum](#a33cf992ee0b07ba342191956aee70fe2) (const FloatType \*src, CountType numValues) noexcept |
|  | Finds the maximum value in the given array. |

## Member Functions

## [◆](#a9daf557f630dec361111be94aaf26f7a)clear()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::clear | ( | FloatType \* | *dest*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Clears a vector of floating point numbers.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a8b25476f92bb014e1e51c075091de7bf)fill()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::fill | ( | FloatType \* | *dest*, | |  |  | FloatType | *valueToFill*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Copies a repeated value into a vector of floating point numbers.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a53304c392020bfebdcfca0fb65ba8e5d)copy()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::copy | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Copies a vector of floating point numbers.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5fe13907c13bce8c94e7ddfa2c36c9b4)copyWithMultiply()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::copyWithMultiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *multiplier*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Copies a vector of floating point numbers, multiplying each value by a given multiplier.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ae73b71c650991dac1a60f54744775704)add() [1/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::add | ( | FloatType \* | *dest*, | |  |  | FloatType | *amountToAdd*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Adds a fixed value to the dest values.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a9994885d5c79245b17d9e150b2079b9a)add() [2/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::add | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *amount*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Adds a fixed value to each src value and stores it in the dest array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa57cfe5e8d4f1cd8dd30129c4dab0e47)add() [3/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::add | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Adds each src value to the corresponding dest value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a3a8196c92e35e999d5b57ba915af73a9)add() [4/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::add | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src1*, | |  |  | const FloatType \* | *src2*, | |  |  | CountType | *num* ) | | staticnoexcept |

Adds each src1 value to the corresponding src2 value and stores the result in the dest array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a8e209b3dffa3381dbfd45c899872cb32)subtract() [1/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::subtract | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Subtracts the src values from the dest values.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa4cb93c2bd23d33b05938094e8479a0d)subtract() [2/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::subtract | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src1*, | |  |  | const FloatType \* | *src2*, | |  |  | CountType | *num* ) | | staticnoexcept |

Subtracts each src2 value from the corresponding src1 value and stores the result in the dest array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#afc6a0bfbc5825264838da1e9ebebaee3)addWithMultiply() [1/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::addWithMultiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *multiplier*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Multiplies each src value by the given multiplier, then adds it to the dest value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa367ad907aa2729f4dc528194bd99a0f)addWithMultiply() [2/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::addWithMultiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src1*, | |  |  | const FloatType \* | *src2*, | |  |  | CountType | *num* ) | | staticnoexcept |

Multiplies each src1 value by the corresponding src2 value, then adds it to the dest value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a6013938db4b1bb6e011eace52d080657)subtractWithMultiply() [1/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::subtractWithMultiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *multiplier*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Multiplies each src value by the given multiplier, then subtracts it from the dest value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a202c65ecaeda8a0319caaff5d617873e)subtractWithMultiply() [2/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::subtractWithMultiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src1*, | |  |  | const FloatType \* | *src2*, | |  |  | CountType | *num* ) | | staticnoexcept |

Multiplies each src1 value by the corresponding src2 value, then subtracts it from the dest value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#adc8e28d67ccfb5a8bd6e45722676dc47)multiply() [1/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::multiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Multiplies the dest values by the src values.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a223565d4ed2162d2073980a800b65b6d)multiply() [2/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::multiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src1*, | |  |  | const FloatType \* | *src2*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Multiplies each src1 value by the corresponding src2 value, then stores it in the dest array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a91e9e841d62fd6228751974374a914eb)multiply() [3/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::multiply | ( | FloatType \* | *dest*, | |  |  | FloatType | *multiplier*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Multiplies each of the dest values by a fixed multiplier.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a9f29d82f26fcd9545e57fbd611767b1e)multiply() [4/4]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::multiply | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *multiplier*, | |  |  | CountType | *num* ) | | staticnoexcept |

Multiplies each of the src values by a fixed multiplier and stores the result in the dest array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a3fe6793adf6acb26d0d441d33d3d01ba)negate()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::negate | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Copies the src vector to dest, negating each value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a86c649a5ff797c37a4beea736e4d26b5)abs()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::abs | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Copies the src vector to dest, taking the absolute of each value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a44a8c8b255e4e56662a0f78692eb8dbb)min() [1/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::min | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *comp*, | |  |  | CountType | *num* ) | | staticnoexcept |

Each element of dest will be the minimum of the corresponding element of the src array and the given comp value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a7413cec87ee08337a043534e73c3773c)min() [2/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::min | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src1*, | |  |  | const FloatType \* | *src2*, | |  |  | CountType | *num* ) | | staticnoexcept |

Each element of dest will be the minimum of the corresponding src1 and src2 values.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#acc993ba162cfb659c3cfe4392bbc42f8)max() [1/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::max | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *comp*, | |  |  | CountType | *num* ) | | staticnoexcept |

Each element of dest will be the maximum of the corresponding element of the src array and the given comp value.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a33b54557d7f22e992316b348aa99b818)max() [2/2]

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::max | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src1*, | |  |  | const FloatType \* | *src2*, | |  |  | CountType | *num* ) | | staticnoexcept |

Each element of dest will be the maximum of the corresponding src1 and src2 values.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ab2481c18dbeefedd10cfe46953f68346)clip()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::clip | ( | FloatType \* | *dest*, | |  |  | const FloatType \* | *src*, | |  |  | FloatType | *low*, | |  |  | FloatType | *high*, | |  |  | CountType | *num* ) | | staticnoexcept |

Each element of dest is calculated by hard clipping the corresponding src element so that it is in the range specified by the arguments low and high.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5728f64836dff34263bb633bc5167021)findMinAndMax()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [Range](classjuce_1_1Range.html)< FloatType > [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::findMinAndMax | ( | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Finds the minimum and maximum values in the given array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a3574502d4d0db9a2343be75d92ad4209)findMinimum()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | FloatType [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::findMinimum | ( | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Finds the minimum value in the given array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a33cf992ee0b07ba342191956aee70fe2)findMaximum()

template<typename FloatType, typename CountType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | FloatType [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) [juce::FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html)< FloatType, CountType >::findMaximum | ( | const FloatType \* | *src*, | |  |  | CountType | *numValues* ) | | staticnoexcept |

Finds the maximum value in the given array.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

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