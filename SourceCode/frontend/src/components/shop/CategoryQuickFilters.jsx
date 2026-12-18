import { Stack, Chip } from '@mui/material';

export const CATEGORY_SUBTYPES = {
  guitars: ['Electric', 'Acoustic', 'Bass'],
  strings: ['Violin', 'Viola'],
  winds: ['Saxophone', 'Trumpet', 'Clarinet', 'French Horn'],
  'pianos-keys': ['Acoustic'],
  'amps-audio': ['Amp', 'Pedal', 'Turntable'],
  'vinyl-tapes-cds': ['Vinyl', 'Cassette', 'CD'],
  apparel: ['Shirt', 'Jacket', 'Boots', 'Hat'],
  'collectibles-gifts': ['Figure', 'Poster', 'Pin', 'Gift'],
};

export default function CategoryQuickFilters({ slug, subtype, condition, onSubtypeChange, onToggleSecondHand }) {
  const subtypes = CATEGORY_SUBTYPES[slug];
  if (!subtypes) return null;

  return (
    <Stack direction="row" spacing={1.25} sx={{ flexWrap: 'wrap', gap: 1.25, mb: 4 }}>
      <Chip
        label="All"
        onClick={() => onSubtypeChange('')}
        color={!subtype ? 'primary' : 'default'}
        variant={!subtype ? 'filled' : 'outlined'}
      />
      {subtypes.map((option) => (
        <Chip
          key={option}
          label={option}
          onClick={() => onSubtypeChange(option)}
          color={subtype === option ? 'primary' : 'default'}
          variant={subtype === option ? 'filled' : 'outlined'}
        />
      ))}
      <Chip
        label="Second-hand"
        onClick={onToggleSecondHand}
        color={condition === 'used' ? 'primary' : 'default'}
        variant={condition === 'used' ? 'filled' : 'outlined'}
      />
    </Stack>
  );
}
