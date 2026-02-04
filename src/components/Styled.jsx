import styled, { css } from "styled-components";

const centerLayout = css`
  text-align: center;
  margin-top: 80px;
`;

const headingRed = css`
  color: red;
`;

const headingBlue = css`
  color: blue;
`;

const baseButtonStyle = css`
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  margin: 8px;
  background: transparent;
  cursor: pointer;
`;

const Wrapper = styled.div`
  ${centerLayout}
`;

const Title = styled.h1`
  ${headingRed}
`;

const Name = styled.h2`
  ${headingBlue}
`;

const BaseButton = styled.button`
  ${baseButtonStyle}
`;

const PrimaryButton = styled(BaseButton)`
  border: 2px solid blue;
  color: blue;
`;

const DangerButton = styled(BaseButton)`
  border: 2px solid red;
  color: red;
`;

export function StyledComponent() {
  return (
    <Wrapper>
      <Title>Selamat datang di pelajaran CSS-in-JS</Title>
      <Name>JayJay</Name>
      <PrimaryButton>Lanjut Belajar!</PrimaryButton>
      <DangerButton>Kembali</DangerButton>
    </Wrapper>
  );
}
