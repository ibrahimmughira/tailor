import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import buttonPreset from './button'; // المسار الصحيح

const myPreset = definePreset(Lara, {
  components: {
    // button: buttonPreset,
  },
  semantic: {
    colorScheme: {
      light: {
        primary: {
          color: '{sky.600}',
          inverseColor: '#ffffff',
          hoverColor: '#b45309',
          activeColor: '#92400e',
        },
        danger: {
          color: '{sky.600}',
        },
      },
      dark: {
        primary: {
          color: '{sky.600}',
          inverseColor: '#ffffff',
          hoverColor: '#b45309',
          activeColor: '#92400e',
        },
        Danger: {
          color: '{primary.50}',
          contrastColor: '{primary.50}',
          hoverColor: '{primary.50}',
          activeColor: '#e63956',
          highlight: {
            background: '{primary.50}',
            color: '{primary.700}',
          },
        },
        formField: {
          BorderWidth: '0',
          // borderRadius: '16px',
        },
      },
    },
  },
});

export default myPreset;
