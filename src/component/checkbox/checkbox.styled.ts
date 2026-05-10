import styled, { css } from 'styled-components';

type Size = 'default' | 'small';

type SizeConfig = {
  box: number;
  radius: number;
  iconSize: number;
};

const sizeMap: Record<Size, SizeConfig> = {
  default: { box: 24, radius: 6, iconSize: 14 },
  small:   { box: 18, radius: 6, iconSize: 10 },
};

const baseCheckbox = css<{ $size?: Size; $icon: string }>`
  appearance: none;
  -webkit-appearance: none;
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
  border: 1px solid #d1d5db;
  background: #fff;
  margin-left: 10px;
  margin-top: 10px;
  transition: background 0.15s, border-color 0.15s, box-shadow 0.15s;

  ${({ $size = 'default' }: { $size?: Size }) => {
    const s = sizeMap[$size];
    return css`
      width: ${s.box}px;
      height: ${s.box}px;
      border-radius: ${s.radius}px;

      &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        opacity: 0;
        transition: opacity 0.15s;
        width: ${s.iconSize}px;
        height: ${s.iconSize}px;
        background-repeat: no-repeat;
        background-position: center;
        background-size: contain;
      }
    `;
  }}

  &:checked {
    background: #2d71f7;
    border-color: #2d71f7;
  }

  &:checked::after {
    opacity: 1;
    background-image: url(${({ $icon }: { $icon: string }) => $icon});
  }

  &:checked:hover:not(:disabled) {
    box-shadow: 0px 0px 1px 3px #2D71F733;
    border-color: #2d71f7;
  }

  &:hover:not(:disabled) {
    border-color: #C1C7D0;
    box-shadow: 0px 0px 1px 3px #81889826;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    border: none;
    background: transparent;
  }
`;

export const CheckboxCheck = styled.input.attrs({ type: 'checkbox' })<{
  $size?: Size;
  $icon: string;
}>`
  ${baseCheckbox}
`;

export const CheckboxMinus = styled.input.attrs({ type: 'checkbox' })<{
  $size?: Size;
  $icon: string;
}>`
  ${baseCheckbox}

  &:checked {
    background: #2d71f7;
    border-color: #2d71f7;
  }

  &:disabled {
    background: transparent;
  }
`;

export const Wrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

export const Label = styled.span`
  font-size: 14px;
  color: #0d0d12;
`;