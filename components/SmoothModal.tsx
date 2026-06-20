"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  ThemeProvider,
  createTheme,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  TextField,
  Zoom,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement<any, any> },
  ref: React.Ref<unknown>,
) {
  return <Zoom ref={ref} {...props} />;
});

interface SmoothModalProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
}

export default function SmoothModal({
  open,
  onClose,
  productName = "H2O 19L",
}: SmoothModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Следим за системной темой (dark mode)
  const [mode, setMode] = useState<"light" | "dark">("dark");
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setMode(isDark ? "dark" : "light");
  }, [open]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "dark"
            ? {
                background: { default: "#071d35", paper: "#0f172a" },
                primary: { main: "#38b6ff" },
                text: { primary: "#ffffff", secondary: "#94a3b8" },
              }
            : {
                background: { default: "#f7fbff", paper: "#ffffff" },
                primary: { main: "#0b5da8" },
                text: { primary: "#071d35", secondary: "#6d8198" },
              }),
        },
        shape: { borderRadius: 16 },
        components: {
          MuiDialog: {
            styleOverrides: {
              paper: {
                backgroundImage: "none",
                boxShadow: "0 24px 70px rgba(0, 0, 0, 0.2)",
              },
            },
          },
        },
      }),
    [mode],
  );

  const handleSubmit = async () => {
    if (!name || !phone) return;
    setLoading(true);

    const BOT_TOKEN = "8925719364:AAH7Jx0ToMljT2hBO7k8_dwnWIhd7J1-uyU";
    const CHAT_ID = "5206404005";
    const text = `🔥 Новый заказ с сайта!\n\n📦 Товар: ${productName}\n👤 Имя: ${name}\n📞 Телефон: ${phone}`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text }),
      });
      setSuccess(true);
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (error) {
      console.error("Ошибка отправки", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSuccess(false);
      setName("");
      setPhone("");
    }, 500); // Сбрасываем стейт после того как модалка исчезнет
  };

  return (
    <ThemeProvider theme={theme}>
      <Dialog
        open={open}
        {...({ transitioncomponent: Transition } as any)}
        keepMounted
        onClose={handleClose}
      >
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>
          Заказ: {productName}
        </DialogTitle>
        <DialogContent>
          {success ? (
            <Box sx={{ py: 4, textAlign: "center" }}>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Успешно! 🎉
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Мы скоро перезвоним вам для подтверждения заказа.
              </Typography>
            </Box>
          ) : (
            <>
              <DialogContentText sx={{ mb: 3 }}>
                Оставьте свои контактные данные, и наш менеджер свяжется с вами.
              </DialogContentText>
              <TextField
                autoFocus
                margin="dense"
                label="Ваше имя"
                type="text"
                fullWidth
                variant="outlined"
                value={name}
                onChange={(e) => setName(e.target.value)}
                sx={{ mb: 2 }}
              />
              <TextField
                margin="dense"
                label="Номер телефона"
                type="tel"
                fullWidth
                variant="outlined"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </>
          )}
        </DialogContent>
        {!success && (
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button
              onClick={handleClose}
              sx={{ color: "text.secondary", fontWeight: "bold" }}
            >
              Отмена
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              disabled={!name || !phone || loading}
              sx={{
                borderRadius: "50px",
                fontWeight: "bold",
                px: 4,
                minWidth: "140px",
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Отправить"
              )}
            </Button>
          </DialogActions>
        )}
      </Dialog>
    </ThemeProvider>
  );
}
