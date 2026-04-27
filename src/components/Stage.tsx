import { Background } from './Background';
import { CharacterLayer } from './CharacterLayer';
import { CG } from './CG';
import { DialogBox } from './DialogBox';
import { Choices } from './Choices';
import { UIOverlay } from './UIOverlay';
import { AchievementToast } from './AchievementToast';

export function Stage() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black select-none">
      <div className="absolute inset-0">
        <Background />
        <CharacterLayer />
        <CG />
        <DialogBox />
        <Choices />
        <UIOverlay />
        <AchievementToast />
      </div>
    </div>
  );
}
