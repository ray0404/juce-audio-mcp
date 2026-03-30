- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [SpringEasingOptions](classjuce_1_1SpringEasingOptions.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1SpringEasingOptions-members.html)

juce::SpringEasingOptions Class Reference

## Detailed Description

A selection of options available for customising a spring style easing function.

---

The documentation for this class was generated from the following file:

- juce\_animation/animation/[juce\_Easings.h](juce__Easings_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
| auto | [withFrequency](#abbba6dea29f450d3439056724c2d70d0) (float newFrequency) const |
|  | Specifies the number of oscillations the easing would undergo. |
| auto | [withAttenuation](#a0de40f808baa244592cac42a9a3ea0c5) (float newAttenuation) const |
|  | Affects how quickly the oscillations die down. |
| auto | [withExtraAttenuationRange](#a46ac44ae35ec1ca8859bd9d34571452e) (float newExtraAttenuationRange) const |
|  | Specifies the input value at which an extra non-physical attenuation begins to be applied. |
| auto | [getFrequency](#a61e1863d58b622161ab40bf13bc351fb) () const |
|  | Returns the value specified by withFrequency. |
| auto | [getAttenuation](#a41dcf0f29aaa754b2ba920118eda1d25) () const |
|  | Returns the value specified by withAttenuation. |
| auto | [getExtraAttenuationRange](#a54050782fb2fc2c2f7325e2f1e712a96) () const |
|  | Returns the value specified by withExtraAttenuationRange. |

## Member Functions

## [◆](#abbba6dea29f450d3439056724c2d70d0)withFrequency()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | auto juce::SpringEasingOptions::withFrequency | ( | float | *newFrequency* | ) | const | | inlinenodiscard |

Specifies the number of oscillations the easing would undergo.

This also affects the speed of the movement.

See also
:   [getFrequency](#a61e1863d58b622161ab40bf13bc351fb "Returns the value specified by withFrequency."), [withAttenuation](#a0de40f808baa244592cac42a9a3ea0c5 "Affects how quickly the oscillations die down."), [withExtraAttenuationRange](#a46ac44ae35ec1ca8859bd9d34571452e "Specifies the input value at which an extra non-physical attenuation begins to be applied.")

References [juce::withMember()](namespacejuce.html#a8add8f19dbd5fd4d074f384b2f04785d).

## [◆](#a0de40f808baa244592cac42a9a3ea0c5)withAttenuation()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | auto juce::SpringEasingOptions::withAttenuation | ( | float | *newAttenuation* | ) | const | | inlinenodiscard |

Affects how quickly the oscillations die down.

See also
:   [getAttenuation](#a41dcf0f29aaa754b2ba920118eda1d25 "Returns the value specified by withAttenuation."), [withFrequency](#abbba6dea29f450d3439056724c2d70d0 "Specifies the number of oscillations the easing would undergo."), [withExtraAttenuationRange](#a46ac44ae35ec1ca8859bd9d34571452e "Specifies the input value at which an extra non-physical attenuation begins to be applied.")

References [juce::withMember()](namespacejuce.html#a8add8f19dbd5fd4d074f384b2f04785d).

## [◆](#a46ac44ae35ec1ca8859bd9d34571452e)withExtraAttenuationRange()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | auto juce::SpringEasingOptions::withExtraAttenuationRange | ( | float | *newExtraAttenuationRange* | ) | const | | inlinenodiscard |

Specifies the input value at which an extra non-physical attenuation begins to be applied.

The value must be in the range [0.05f, 0.98f].

This ensures that the easing always reaches an output value of 1.0f when the input value is 1.0f. If the attenuation is set sufficiently high this won't have a visible effect.

See also
:   [getExtraAttenuationRange](#a54050782fb2fc2c2f7325e2f1e712a96 "Returns the value specified by withExtraAttenuationRange."), [withFrequency](#abbba6dea29f450d3439056724c2d70d0 "Specifies the number of oscillations the easing would undergo."), [withAttenuation](#a0de40f808baa244592cac42a9a3ea0c5 "Affects how quickly the oscillations die down.")

References [juce::withMember()](namespacejuce.html#a8add8f19dbd5fd4d074f384b2f04785d).

## [◆](#a61e1863d58b622161ab40bf13bc351fb)getFrequency()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto juce::SpringEasingOptions::getFrequency | ( |  | ) | const | | inlinenodiscard |

Returns the value specified by withFrequency.

If no value was specified the default value is 3.0f.

See also
:   [withFrequency](#abbba6dea29f450d3439056724c2d70d0 "Specifies the number of oscillations the easing would undergo.")

## [◆](#a41dcf0f29aaa754b2ba920118eda1d25)getAttenuation()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto juce::SpringEasingOptions::getAttenuation | ( |  | ) | const | | inlinenodiscard |

Returns the value specified by withAttenuation.

If no value was specified the default value is 3.0f.

See also
:   [withAttenuation](#a0de40f808baa244592cac42a9a3ea0c5 "Affects how quickly the oscillations die down.")

## [◆](#a54050782fb2fc2c2f7325e2f1e712a96)getExtraAttenuationRange()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | auto juce::SpringEasingOptions::getExtraAttenuationRange | ( |  | ) | const | | inlinenodiscard |

Returns the value specified by withExtraAttenuationRange.

If no value was specified the default value is 0.25f.

See also
:   [withExtraAttenuationRange](#a46ac44ae35ec1ca8859bd9d34571452e "Specifies the input value at which an extra non-physical attenuation begins to be applied.")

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