The important shift is that we should stop treating the characters as a collection of SVG shapes and start treating them as designed, reusable 2D character assets with a production pipeline.

For Caphé, I recommend using Figma as the character-design and asset-authoring environment, its Plugin API to generate and organize the designs, and Phaser as the runtime that animates and displays them.

That gives us more expressive characters without tying the artwork to the game engine.

## 1. The character system I would build

Instead of generating one flat character image for every expression, create a layered character with independent parts:

- Head, hair, ears, neck and body.
- Eyes, eyebrows, mouth and facial expressions.
- Upper arms, forearms and hands.
- Clothing layers and accessories.
- Optional props such as a phone, paycheck, bank card or laptop.

Those layers allow us to create multiple poses and expressions from one consistent character identity.

Proposed character asset pipeline

Figma character design system

Master character · Layers · Components · Variants

Figma Plugin API

Generate designs · Set properties · Organize assets · Export

Asset processing

SVG cleanup · PNG rendering · Sprite sheets · Metadata

Phaser Character Runtime

Character states · Dialogue · Reactions · Gameplay

## 2. Use Figma's vector illustration generation for the artwork

There is a distinction worth making:

- Figma Plugin API: creates, modifies, groups, labels, and exports design layers through code.
- Figma vector illustration generation: generates more sophisticated editable vector illustrations from a description.
- Figma REST API: can retrieve design information and export assets, but isn't the primary tool for creating complex illustrations.

For your objective, I would combine the first two.

A character should look closer to an illustrated animated education-game character than a collection of geometric shapes.

## 3. Three character builds to develop

These are the first three visual directions I would prototype.

Build A — Ayden: expressive learner

[Graphic Novel Illustrations Various Poses Midjourney Prompt | PromptBase](https://images.openai.com/static-rsc-4/xzaXQXyXIIh4hHCLQ6iVtywq04P3elmDOj75kbvwMjZeOQintdgFotp-JLl9_NgI9Av7EjHmgJb7fYuh1FkedkWqQ9sh75rhbp4cV5AoVefn55ywP1PRYR3_IMPvUFBU4ArH55VkNzXbK2HikQzD-vG8bba5k4MBNCIjqJjhpjU?purpose=inline)

[promptbase.com](https://promptbase.com/prompt/graphic-novel-illustrations-various-poses?utm_source=chatgpt.com)

Visual direction: expressive face, layered casual clothing, natural proportions, detailed hair, articulated hands.

Required poses: neutral, explaining a decision, confused, celebrating, concerned.

Build B — Zoey: financial coach

[Lena Rivera - Character Life Simulation by Jabali AI](https://images.openai.com/static-rsc-4/o2wumzPr2LSL1mDjyCjmVA4hNKWDUDR3PvdxqzFqQ2bxCGBdglWWnjMQj6XiGIhVbll2pcaopDfXcFjHx7ut-uWXK6q7nsfWfgd-WWScYONQ9TjaMM1wz2rx7fuHgcIgfDI9hmjZ04nqLpPKNb5kDzGZd3_5WJUlNLMlPtAYjF4?purpose=inline)

[jabali.ai](https://www.jabali.ai/game/e2a40742-c14b-448d-8326-d9f6435c751a/character-life-simulation/lena-rivera/?utm_source=chatgpt.com)

Visual direction: confident body language, expressive hands, professional casual clothing, approachable personality.

Required poses: teaching, listening, pointing to information, encouraging, explaining.

Build C — Zari: banking representative

[Pro Bazaar AI - Asset Details - Consistent Character Sheet - 6 Poses](https://images.openai.com/static-rsc-4/h_VapLmJ613Hg9kXDdIG2e1ZyemwyueNGCIv7PBB6sqGU1MmsO1IzPbra8uR4pfh9FpfNMOU4fyjjAUYTFsGmZt_j8sLdfDaJO9aW1Gambu82QyHg05wvnC0_2upyANQIExSclzKCB1LEeCSXc1ixC2wp23S_Mty4fqIcX573zc?purpose=inline)

[probazaar.ai](https://www.probazaar.ai/item/consistent-character-sheet-6-poses?utm_source=chatgpt.com)

Visual direction: professional styling, banking props, distinctive silhouette, natural facial expressions.

Required poses: greeting, explaining an account, presenting options, reacting.

These are concept directions, not finished assets. I would establish Jordan's design first, approve the visual language, then generate the other characters from the same design specification.

## 4. What the Caphé Character Studio plugin should do

I recommend building a reusable Figma plugin with this interface:

Caphé Character Studio

Proposed plugin

CHARACTER BUILDER

Character

Ayden

Zoey

Zari

Character pose

Idle

Talking

Explaining

Reacting

Illustration style

Modern 2D animation

Editorial illustration

Stylized 2.5D

Detail level

Medium

High

Proposed generation configuration

Character: Ayden

Pose: Explaining

Style: Modern 2D animation

Detail: High detail

Use this configuration to develop the pluginInteractive specification preview; this is not yet connected to Figma.

The plugin's primary actions should be:

1. Generate character design.
2. Create pose variants.
3. Create an expression sheet.
4. Organize character layers and components.
5. Export selected character assets for Phaser.
6. Generate a JSON manifest describing the exported assets.

## 5. Phaser export specification

I would standardize the output like this:

```
caphe-character-library/
└── ayden/
    ├── master/
    │   └── ayden-master.svg
    ├── poses/
    │   ├── ayden-idle.png
    │   ├── ayden-talking.png
    │   ├── ayden-explaining.png
    │   └── ayden-reacting.png
    ├── expressions/
    │   ├── neutral.png
    │   ├── happy.png
    │   ├── confused.png
    │   └── concerned.png
    └── character.json
```

The JSON manifest would identify the character, dimensions, asset locations, states, and version.

For Phaser, I would initially use full-character pose images rather than independently animating every limb. This is simpler and visually consistent. We can introduce skeletal animation when we need walking, gesturing, or continuous movement.

## 6. One Figma access limitation

I checked the available Figma connection and attempted to create the custom plugin. Figma returned a permission denial. The connected team currently reports a View seat, so I could not deploy the plugin into the account library.

The plugin itself is a viable build. We need an account/team permission that allows plugin creation before I can install and test it there.

The next input I need is your existing Figma Design file URL, if you have one. If you don't, we can first resolve the plugin permissions and establish a new character-design file.

My recommended first milestone is one production-quality Jordan character sheet: master illustration, five poses, four expressions, layered source artwork, and Phaser-ready exports. Once that works, the system becomes repeatable for Alex, Morgan, and the rest of the Caphé cast.


## Caphé Character Studio — Ayden build

Figma access required

The requested configuration is defined:

| Setting        | Configuration                   |
| -------------- | ------------------------------- |
| Character      | Ayden                           |
| Pose           | Explaining                      |
| Art direction  | Modern 2D animation             |
| Detail         | High                            |
| Runtime target | Phaser 3 / TypeScript           |
| Export format  | PNG assets + JSON manifest      |
| Source format  | Editable, layered Figma vectors |

One blocker: the Figma connection previously reported a View-level seat, and Figma denied plugin creation. That permission has not been reported as changed, so I can't create or deploy the plugin in that workspace yet. I won't retry the denied operation without a permission change.

### Plugin workflow to implement

## Caphé Character Studio

Ayden

Configuration selected

[Man explains and points aside with hands. Male character represents something with hand gesture.](https://images.openai.com/static-rsc-4/BTvmDsuy4fa1S4YUrlOccwuX85ZDvvQUjWoFDDuru3hp_wjUNfGQlL28iNALtBMV9wtD6ZqFeqvpvWJpZnRGjzkDuGf63qfuu3JxBnWyi1zQBCKWhaVr3FYH6hwAaQ97KFxzsmwkHXMx6ROaaYeQzVPB_GG9ZSEOZt9EaR5cIvNKS9sWZqoIIu0hO9RULmzn?purpose=inline)

Art direction reference only — not a generated or finalized Figma asset.

Generation

- Create editable character master
- Organize head, hair, face, torso, clothing, arms, hands and accessories into named layers
- Generate Explaining pose and expression variants
- Create reusable character components\
  Phaser export
- Export transparent PNG pose
- Export optional individual body-part assets
- Generate `character.json`
- Validate dimensions, anchors, file names and asset references

### Target export structure

```
caphe-character-library/
└── ayden/
    ├── source/
    │   └── ayden-master.fig
    ├── poses/
    │   └── ayden-explaining.png
    ├── expressions/
    │   ├── neutral.png
    │   ├── explaining.png
    │   └── encouraging.png
    ├── parts/
    │   ├── head.png
    │   ├── torso.png
    │   ├── left-arm.png
    │   └── right-arm.png
    └── character.json
```

### Phaser manifest contract

```
{
  "id": "ayden",
  "name": "Ayden",
  "version": "0.1.0",
  "style": "modern-2d-animation",
  "detail": "high",
  "defaultPose": "explaining",
  "texture": "poses/ayden-explaining.png",
  "poses": {
    "explaining": "poses/ayden-explaining.png"
  },
  "expressions": {
    "neutral": "expressions/neutral.png",
    "explaining": "expressions/explaining.png",
    "encouraging": "expressions/encouraging.png"
  },
  "anchor": {
    "x": 0.5,
    "y": 1.0
  }
}
```

The first runtime build should use complete pose images. The separate body-part exports preserve a path toward skeletal animation without making the initial Phaser implementation unnecessarily complex.

### Build sequence

1. Generate Ayden's editable master artwork.
2. Produce the Explaining pose and expression variants.
3. Validate layer names and component structure.
4. Export Phaser-ready assets and manifest.
5. Load the manifest in a Phaser character loader.
6. Test Ayden inside the First Paycheck workplace scene.

Required next step: change the Figma workspace access from View to an editing seat with permission to create generative plugins. Once that is available, the plugin can be created and its actual source files implemented.