- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioSource](classjuce_1_1AudioSource.html)

[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[List of all members](classjuce_1_1AudioSource-members.html)

juce::AudioSource Class Referenceabstract

## Detailed Description

Base class for objects that can produce a continuous stream of audio.

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") has two states: 'prepared' and 'unprepared'.

When a source needs to be played, it is first put into a 'prepared' state by a call to [prepareToPlay()](#a33632aded3deb6d35214cb86aed69d9e "Tells the source to prepare for playing."), and then repeated calls will be made to its [getNextAudioBlock()](#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.") method to process the audio data.

Once playback has finished, the [releaseResources()](#a19b1b0a38d6666b94d8e86156d064768 "Allows the source to release anything it no longer needs after playback has stopped.") method is called to put the stream back into an 'unprepared' state.

See also
:   [AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html "A type of AudioSource that will read from an AudioFormatReader."), [ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html "A type of AudioSource that takes an input source and changes its sample rate.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_AudioSource.h](juce__AudioSource_8h.html)

Inheritance diagram for juce::AudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
| virtual | [~AudioSource](#a7b46d64fd02b8895937520d76faa0292) ()=default |
|  | Destructor. |
| virtual void | [prepareToPlay](#a33632aded3deb6d35214cb86aed69d9e) (int samplesPerBlockExpected, double sampleRate)=0 |
|  | Tells the source to prepare for playing. |
| virtual void | [releaseResources](#a19b1b0a38d6666b94d8e86156d064768) ()=0 |
|  | Allows the source to release anything it no longer needs after playback has stopped. |
| virtual void | [getNextAudioBlock](#afa18b8ebcf39f268b075c7833bb6b79d) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &bufferToFill)=0 |
|  | Called repeatedly to fetch subsequent blocks of audio data. |

|  |  |
| --- | --- |
| Protected Member Functions | |
|  | [AudioSource](#a1fe269c67aa5d0dcf7cb23d485957df6) ()=default |
|  | Creates an [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio."). |

## Constructors and Destructors

## [◆](#a1fe269c67aa5d0dcf7cb23d485957df6)AudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::AudioSource::AudioSource | ( |  | ) |  | | protecteddefault |

Creates an [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.").

Referenced by [juce::MixerAudioSource::addInputSource()](classjuce_1_1MixerAudioSource.html#a9fd8811ab51c194430dca839f7b934e2), [juce::ChannelRemappingAudioSource::ChannelRemappingAudioSource()](classjuce_1_1ChannelRemappingAudioSource.html#acc93c6c16562c9d845fd240fe0f28efc), [juce::IIRFilterAudioSource::IIRFilterAudioSource()](classjuce_1_1IIRFilterAudioSource.html#a667825fac68350cc18e18a357e50e74c), [juce::MixerAudioSource::removeInputSource()](classjuce_1_1MixerAudioSource.html#a270e47734b6743ed951ab2e846bb6ce9), [juce::ResamplingAudioSource::ResamplingAudioSource()](classjuce_1_1ResamplingAudioSource.html#ad575fa288fcca2b6ffa37b0efa9ce26b), and [juce::ReverbAudioSource::ReverbAudioSource()](classjuce_1_1ReverbAudioSource.html#a42ddf32a2da01ef6849d9113b9f15dae).

## [◆](#a7b46d64fd02b8895937520d76faa0292)~AudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual juce::AudioSource::~AudioSource | ( |  | ) |  | | virtualdefault |

Destructor.

## Member Functions

## [◆](#a33632aded3deb6d35214cb86aed69d9e)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::AudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | pure virtual |

Tells the source to prepare for playing.

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") has two states: prepared and unprepared.

The [prepareToPlay()](#a33632aded3deb6d35214cb86aed69d9e "Tells the source to prepare for playing.") method is guaranteed to be called at least once on an 'unprepared' source to put it into a 'prepared' state before any calls will be made to [getNextAudioBlock()](#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data."). This callback allows the source to initialise any resources it might need when playing.

Once playback has finished, the [releaseResources()](#a19b1b0a38d6666b94d8e86156d064768 "Allows the source to release anything it no longer needs after playback has stopped.") method is called to put the stream back into an 'unprepared' state.

Note that this method could be called more than once in succession without a matching call to [releaseResources()](#a19b1b0a38d6666b94d8e86156d064768 "Allows the source to release anything it no longer needs after playback has stopped."), so make sure your code is robust and can handle that kind of situation.

Parameters
:   |  |  |
    | --- | --- |
    | samplesPerBlockExpected | the number of samples that the source will be expected to supply each time its [getNextAudioBlock()](#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.") method is called. This number may vary slightly, because it will be dependent on audio hardware callbacks, and these aren't guaranteed to always use a constant block size, so the source should be able to cope with small variations. |
    | sampleRate | the sample rate that the output will be used at - this is needed by sources such as tone generators. |

See also
:   [releaseResources](#a19b1b0a38d6666b94d8e86156d064768 "Allows the source to release anything it no longer needs after playback has stopped."), [getNextAudioBlock](#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.")

Implemented in [juce::AudioAppComponent](classjuce_1_1AudioAppComponent.html#a9ee670eb7d06bff0b15940faab0566ad), [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#a446bee4dc6bec624d71b8f39a2dda70b), [juce::AudioTransportSource](classjuce_1_1AudioTransportSource.html#a07f66675bd2cb3b9e4a947379740da0a), [juce::BufferingAudioSource](classjuce_1_1BufferingAudioSource.html#af233e5c28e871e87e6ed9fae6e57b991), [juce::ChannelRemappingAudioSource](classjuce_1_1ChannelRemappingAudioSource.html#a38d33d10340f16ecfcaf879df90c46c4), [juce::IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html#a3c2e2450e62d763017b01e73074a1c09), [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#a71d9391efe68cb716adfff6d311d403a), [juce::MixerAudioSource](classjuce_1_1MixerAudioSource.html#aac3e221a834af62edd955e999093839d), [juce::ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html#a6586c31ddf4f6e53001599e561ca3b8b), [juce::ReverbAudioSource](classjuce_1_1ReverbAudioSource.html#a794dc93d8064b56d37d07d05756229fa), and [juce::ToneGeneratorAudioSource](classjuce_1_1ToneGeneratorAudioSource.html#a01e6737742098e37abb850c7943af4b5).

## [◆](#a19b1b0a38d6666b94d8e86156d064768)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::AudioSource::releaseResources | ( |  | ) |  | | pure virtual |

Allows the source to release anything it no longer needs after playback has stopped.

This will be called when the source is no longer going to have its [getNextAudioBlock()](#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.") method called, so it should release any spare memory, etc. that it might have allocated during the [prepareToPlay()](#a33632aded3deb6d35214cb86aed69d9e "Tells the source to prepare for playing.") call.

Note that there's no guarantee that [prepareToPlay()](#a33632aded3deb6d35214cb86aed69d9e "Tells the source to prepare for playing.") will actually have been called before [releaseResources()](#a19b1b0a38d6666b94d8e86156d064768 "Allows the source to release anything it no longer needs after playback has stopped."), and it may be called more than once in succession, so make sure your code is robust and doesn't make any assumptions about when it will be called.

See also
:   [prepareToPlay](#a33632aded3deb6d35214cb86aed69d9e "Tells the source to prepare for playing."), [getNextAudioBlock](#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.")

Implemented in [juce::AudioAppComponent](classjuce_1_1AudioAppComponent.html#ac845b28d0ba4b4f1bbbf008054dd42cf), [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#a57a05b37b28bbf8c18a20cfaaccddaea), [juce::AudioTransportSource](classjuce_1_1AudioTransportSource.html#a383c8c7f121d8fa13e8b22afd55d0482), [juce::BufferingAudioSource](classjuce_1_1BufferingAudioSource.html#ae6b6084c0fe7ac9dfffe599ae7ceab2e), [juce::ChannelRemappingAudioSource](classjuce_1_1ChannelRemappingAudioSource.html#aa336f50ec5b88c52733a7c0f8ce1cf62), [juce::IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html#a6e070bb9f28749a4afb64313031478d1), [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#afa734baf9bdb76bb1c8fe6d7d52e8b1d), [juce::MixerAudioSource](classjuce_1_1MixerAudioSource.html#afbf8581c5fc6df7df4e87c8310310d0c), [juce::ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html#a298de4949df68699e1832953ae477190), [juce::ReverbAudioSource](classjuce_1_1ReverbAudioSource.html#ae48d1e03fbd36136791a0f9af7edc9f2), and [juce::ToneGeneratorAudioSource](classjuce_1_1ToneGeneratorAudioSource.html#a05f6aba4988a82fa23f1f67566cbc51f).

## [◆](#afa18b8ebcf39f268b075c7833bb6b79d)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::AudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & | *bufferToFill* | ) |  | | pure virtual |

Called repeatedly to fetch subsequent blocks of audio data.

After calling the [prepareToPlay()](#a33632aded3deb6d35214cb86aed69d9e "Tells the source to prepare for playing.") method, this callback will be made each time the audio playback hardware (or whatever other destination the audio data is going to) needs another block of data.

It will generally be called on a high-priority system thread, or possibly even an interrupt, so be careful not to do too much work here, as that will cause audio glitches!

See also
:   [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock()."), [prepareToPlay](#a33632aded3deb6d35214cb86aed69d9e "Tells the source to prepare for playing."), [releaseResources](#a19b1b0a38d6666b94d8e86156d064768 "Allows the source to release anything it no longer needs after playback has stopped.")

Implemented in [juce::AudioAppComponent](classjuce_1_1AudioAppComponent.html#ace2cb9b60b8e04e1c8df14e27b2d0305), [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#afe3b5ee4fb7ef988ad5dfa2090537298), [juce::AudioTransportSource](classjuce_1_1AudioTransportSource.html#a59191384e555ac018a6f504bd39661ee), [juce::BufferingAudioSource](classjuce_1_1BufferingAudioSource.html#a135a967ceede57c3eb7c01e8e4e7d7be), [juce::ChannelRemappingAudioSource](classjuce_1_1ChannelRemappingAudioSource.html#a2754178538f60806c48fcbb3ce070a75), [juce::IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html#ac6ef798affb9aa27fe10db8a19d3e096), [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#af8bde42714b20126f3ba9ac3d51f5176), [juce::MixerAudioSource](classjuce_1_1MixerAudioSource.html#a4eb7253b5cf7f389fc1f6df5a8df1dca), [juce::ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html#a6204573a30cef12f1ed96883ade0dc22), [juce::ReverbAudioSource](classjuce_1_1ReverbAudioSource.html#ae6d003ecaef4ff4a57310c8570a50be4), and [juce::ToneGeneratorAudioSource](classjuce_1_1ToneGeneratorAudioSource.html#a68fc5635bc1d7af97a8d9329c63899ee).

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