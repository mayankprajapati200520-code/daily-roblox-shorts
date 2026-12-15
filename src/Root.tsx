import React from 'react';
import {Composition} from 'remotion';
import {AuraLawShort, AURA_LAW_DURATION} from './scenes/AuraLawShort';
import {PartyLawShort, PARTY_LAW_DURATION} from './scenes/PartyLawShort';
import {SmileLawShort, SMILE_LAW_DURATION} from './scenes/SmileLawShort';
import {OneDollarLawShort, ONE_DOLLAR_LAW_DURATION} from './scenes/OneDollarLawShort';
import {MysteryDoorShort, MYSTERY_DOOR_DURATION} from './scenes/MysteryDoorShort';
import {SkyWatcherShort, SKY_WATCHER_DURATION} from './scenes/SkyWatcherShort';
import {WordLimitShort, WORD_LIMIT_DURATION} from './scenes/WordLimitShort';
import {PreciousMoneyShort, PRECIOUS_MONEY_DURATION} from './scenes/PreciousMoneyShort';
import {LastHouseShort, LAST_HOUSE_DURATION} from './scenes/LastHouseShort';
import {ImpossibleShopShort, IMPOSSIBLE_SHOP_DURATION} from './scenes/ImpossibleShopShort';
import {OppositeMoneyShort, OPPOSITE_MONEY_DURATION} from './scenes/OppositeMoneyShort';
import {LiesFloatShort, LIES_FLOAT_DURATION} from './scenes/LiesFloatShort';
import {DailyAutoShort, DAILY_AUTO_DURATION} from './scenes/DailyAutoShort';
import {RobloxShowcase} from './scenes/RobloxShowcase';
import {ShowcaseOutfitsWide, ShowcaseStillsPortrait} from './scenes/ShowcaseStills';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DailyAutoShort"
        component={DailyAutoShort}
        durationInFrames={DAILY_AUTO_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LiesFloatShort"
        component={LiesFloatShort}
        durationInFrames={LIES_FLOAT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OppositeMoneyShort"
        component={OppositeMoneyShort}
        durationInFrames={OPPOSITE_MONEY_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WordLimitShort"
        component={WordLimitShort}
        durationInFrames={WORD_LIMIT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PreciousMoneyShort"
        component={PreciousMoneyShort}
        durationInFrames={PRECIOUS_MONEY_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LastHouseShort"
        component={LastHouseShort}
        durationInFrames={LAST_HOUSE_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ImpossibleShopShort"
        component={ImpossibleShopShort}
        durationInFrames={IMPOSSIBLE_SHOP_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SkyWatcherShort"
        component={SkyWatcherShort}
        durationInFrames={SKY_WATCHER_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MysteryDoorShort"
        component={MysteryDoorShort}
        durationInFrames={MYSTERY_DOOR_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AuraLawShort"
        component={AuraLawShort}
        durationInFrames={AURA_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PartyLawShort"
        component={PartyLawShort}
        durationInFrames={PARTY_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneDollarLawShort"
        component={OneDollarLawShort}
        durationInFrames={ONE_DOLLAR_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SmileLawShort"
        component={SmileLawShort}
        durationInFrames={SMILE_LAW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RobloxShowcase"
        component={RobloxShowcase}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShowcaseOutfitsWide"
        component={ShowcaseOutfitsWide}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ShowcaseStillsPortrait"
        component={ShowcaseStillsPortrait}
        durationInFrames={4}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
