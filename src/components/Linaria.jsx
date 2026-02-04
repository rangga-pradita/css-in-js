import { styled } from "@linaria/react";

const baseButtonStyle = `
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: bold;
    margin: 8px;
    background: transparent;
    cursor: pointer;
    `;

const Wrapper = styled.div`
    text-align: center;
    margin-top: 80px;
    `;

const Title = styled.h1`
    color: green;
    `;

const Name = styled.h2`
    color: blue;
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

export function Linaria() {
  return (
    <Wrapper>
      <Title>Selamat datang di pelajaran CSS-in-JS</Title>
      <Name>JayJay</Name>
      <PrimaryButton>Lanjut Belajar!</PrimaryButton>
      <DangerButton>Kembali</DangerButton>
    </Wrapper>
  );
}