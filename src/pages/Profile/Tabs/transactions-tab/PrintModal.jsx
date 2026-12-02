import styled, { createGlobalStyle } from "styled-components";
import { createPortal } from "react-dom";
import { AiFillCloseCircle } from "react-icons/ai";
import { BsCheckCircleFill } from "react-icons/bs";
import { IoReloadCircleSharp } from "react-icons/io5";

import ModalXs from "../../../../components/Modal/ModalXs";
import TitleBody from "../../../../components/TitleBody";
import TitleHeader from "../../../../components/TitleHeader";
import Button from "../../../../components/Button";

import {
  ConvertJalali,
  convertToPersian,
  getTranslation,
} from "../../../../services/Utility";

const STATUSES = {
  0: {
    color: "#00966d",
    Icon: BsCheckCircleFill,
    heading: "744",
    description: "745",
  },
  1: {
    color: "#FFC700",
    Icon: IoReloadCircleSharp,
    heading: "759",
    description: "760",
  },
};

const FAILED_STATUS = {
  color: "#C30000",
  Icon: AiFillCloseCircle,
  heading: "761",
  description: "762",
};

const PrintStyles = createGlobalStyle`
  @media print {

    @page {
      margin: 0;
    }

    body {
      background: #fff !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body * {
      visibility: hidden !important;
    }

    #print-header,
    #print-header * {
      visibility: visible !important;
    }

    #print-header {
      position: fixed !important;
      top: 50% !important;
      left: 50% !important;
      transform: translate(-50%, -50%) !important;

      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;

      width: 90% !important;
      max-width: 500px !important;
      margin: 0 !important;
      padding: 32px !important;

      background: #fff !important;
      box-shadow: none !important;
      border-radius: 0 !important;

      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    /* تمام متن‌های عادی مشکی */
    #print-header .receipt-text,
    #print-header .receipt-text * {
      color: #000 !important;
      -webkit-text-fill-color: #000 !important;
    }

    /* آیکون وضعیت: حفظ رنگ واقعی */
    #print-header .status-icon,
    #print-header .status-icon svg {
      color: var(--status-color) !important;
      fill: var(--status-color) !important;
    }

    /* عنوان وضعیت: حفظ رنگ واقعی */
    #print-header .status-heading,
    #print-header .status-heading *,
    #print-header .status-heading h1,
    #print-header .status-heading h2,
    #print-header .status-heading h3,
    #print-header .status-heading h4 {
      color: var(--status-color) !important;
      -webkit-text-fill-color: var(--status-color) !important;
    }

    /* مخفی کردن دکمه چاپ */
    #print-header .print-hide,
    #print-header .print-hide * {
      display: none !important;
      visibility: hidden !important;
    }

    /* حذف محدودیت‌های احتمالی مدال */
    #print-header img {
      print-color-adjust: exact !important;
    }
  }
`;

const Receipt = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const StatusIcon = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  color: ${({ $color }) => $color};

  &::before {
    content: "";
    position: absolute;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: white;
  }

  svg {
    z-index: 1;
  }

  @media (max-width: 1000px) {
    margin-bottom: 4px;

    &::before {
      width: 34px;
      height: 34px;
    }

    svg {
      width: 56px;
      height: 56px;
    }
  }
`;

const Info = styled.div`
  width: 100%;
  margin-top: 20px;
  padding: 0 20px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;

  &:not(:last-child) {
    border-bottom: 1px solid #454545;
  }

  @media (max-width: 480px) {
    gap: 8px;
    padding: 5px 0;
  }
`;

const AssetValue = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const PrintAction = styled.div`
  margin: 8px 0;
`;

const PrintModal = ({
  code,
  date,
  time,
  status,
  title,
  count,
  gif,
  setOpenPrint,
}) => {
  const close = () => setOpenPrint(false);

  const { color, Icon, heading, description } =
    STATUSES[status] ?? FAILED_STATUS;

  const handlePrint = () => {
    const previousTitle = document.title;

    document.title = code ?? "";

    const restoreTitle = () => {
      document.title = previousTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };

    window.addEventListener("afterprint", restoreTitle, {
      once: true,
    });

    window.print();
  };

  const rows = [
    {
      label: "750",
      value: (
        <AssetValue>
          <img loading="lazy" width={26} height={26} src={gif} alt="" />
          <TitleBody
            title={`${getTranslation("353")} ${convertToPersian(count)}`}
          />
        </AssetValue>
      ),
    },
    {
      label: "747",
      value: <TitleBody title={code} />,
    },
    {
      label: "748",
      value: <TitleBody title={ConvertJalali(date)} />,
    },
    {
      label: "749",
      value: <TitleBody title={convertToPersian(time)} />,
    },
    {
      label: "750",
      value: <TitleBody title={title} />,
    },
    {
      label: "751",
      value: <TitleBody title={convertToPersian(count)} />,
    },
  ];

  return createPortal(
    <>
      <PrintStyles />

      <ModalXs
        global
        onlyExit
        handleExitClick={close}
        onClose={close}
        hideTitle
        compact
      >
        <Receipt
          id="print-header"
          style={{
            "--status-color": color,
          }}
        >
          <StatusIcon className="status-icon" $color={color}>
            <Icon size={80} />
          </StatusIcon>

          <div className="status-heading">
            <TitleHeader
              noMargin
              big
              color={color}
              title={getTranslation(heading)}
            />
          </div>

          <div className="receipt-text">
            <TitleBody title={getTranslation(description)} />
          </div>

          <Info>
            {rows.map(({ label, value }, index) => (
              <Row key={index}>
                <div className="receipt-text">
                  <TitleBody title={getTranslation(label)} />
                </div>

                <div className="receipt-text">{value}</div>
              </Row>
            ))}

            <PrintAction className="print-hide">
              <Button full label={getTranslation("67")} onClick={handlePrint} />
            </PrintAction>
          </Info>
        </Receipt>
      </ModalXs>
    </>,
    document.body,
  );
};

export default PrintModal;
