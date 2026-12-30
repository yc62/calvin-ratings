import { RatingForm } from '@/components/rating-form';
import { BottomSheet } from '@/components/bottom-sheet';
import type { NewRatingInput } from '@/types';

interface QuickRateSheetProps {
  visible: boolean;
  onClose: () => void;
  spaceId: number;
  onSubmit: (input: NewRatingInput) => void;
}

/**
 * The "Rate this spot" bottom sheet on the home screen. Wraps the
 * rating form in a bottom sheet, preselecting the given space. Submitting
 * the form forwards the rating and closes the sheet.
 *
 * @param visible - Whether the sheet is shown.
 * @param onClose - Called when the sheet is dismissed.
 * @param spaceId - Space preselected in the rating form.
 * @param onSubmit - Called with the completed rating when submitted.
 */
export function QuickRateSheet({ visible, onClose, spaceId, onSubmit }: QuickRateSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose} title="Rate this spot">
      <RatingForm
        initialSpaceId={spaceId}
        // Forward the rating to the caller, then dismiss the sheet.
        onSubmit={(input) => {
          onSubmit(input);
          onClose();
        }}
      />
    </BottomSheet>
  );
}
