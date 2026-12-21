> 🚀 **free trading signals — daily picks** — [start here](https://194-242-56-10.sslip.io/m/gh)

# VietLens

Vietnamese stock analysis terminal using the method: *sector wave → leading ticker → entry point → discipline*. It does not take orders and does not hold funds.

VietLens is a personal project by `lucthienphong1120`, renamed and developed further from [Horsemoon](https://github.com/RinNguyens/rinng-horsemoon) under the MIT license. It is a **self-hosted** application: you run everything on your own machine and configure your own data sources; the project does not operate a shared data service.

> VietLens is an analysis tool, **not investment advice**. Every buy/sell decision is yours.

![Architecture diagram of VietLens](docs/assets/vietlens-architecture.svg)

Daily data can currently be loaded from VCI without a separate API key; VCI is an unofficial source that may change or block access and offers no long-term free-access guarantee. DNSE LightSpeed is optional for realtime and requires an API Key/Secret. The analytics pipeline runs every evening to calculate the market regime, sector waves (RRG), scores from 6 analysts, the convergence score, Early Buy Radar, and the analysis plan. The Go Gateway serves the results to the web app. Formulas are in [docs/10-analytics-methodology.md](docs/10-analytics-methodology.md), and data source comparison is in [docs/16-provider-selection.md](docs/16-provider-selection.md).

![VietLens analysis flow for a session](docs/assets/vietlens-analytics-flow.svg)

An end-of-day session goes through four steps: inputs and base indicators, market and sector context, scoring each ticker, then a conclusion with a trading plan. The numbers in the image are illustrative.

## Interface

Screenshots from a real run on a VPS: the Go Gateway reads VCI daily data; the status is “Dữ liệu đóng cửa” because DNSE realtime is not enabled.

| Landing | Overview |
|---|---|
| ![Landing](docs/assets/screenshots/landing.png) | ![Overview](docs/assets/screenshots/overview.png) |
| Starts with the question of where the market stands, then leads into the terminal. | Indices, market regime, breadth, and opportunities during the session. |

| Analysis Desk | Stock |
|---|---|
| ![Analysis Desk](docs/assets/screenshots/analysis-desk.png) | ![HPG stock](docs/assets/screenshots/stock-hpg.png) |
| Six analysts score each ticker, plus convergence score and conclusion. | Conclusion, plan, six perspectives, and price zones for a ticker. |

| Chart | Ask AI |
|---|---|
| ![HPG chart](docs/assets/screenshots/chart-hpg.png) | ![Ask AI](docs/assets/screenshots/ask-ai.png) |
| Daily candles with MA, Bollinger, RSI, MACD, and volume profile. | Ask in Vietnamese; answers are based on the session's data. |

How to use each screen: [docs/19-user-guide.md](docs/19-user-guide.md).

## Self-host in 15 minutes

> On a Linux VPS that already has nginx, use the native guide (systemd + PostgreSQL/TimescaleDB + nginx, no Docker): [docs/18-vps-linux-setup.md](docs/18-vps-linux-setup.md).

### 1. Install the tools

Node ≥ 22.13, pnpm ≥ 11.10, Docker, Go 1.25, [uv](https://docs.astral.sh/uv/), and [go-task](https://taskfile.dev).

### 2. Get the source code and configure it

```bash
git clone https://github.com/lucthienphong1120/vietlens.git
```

```bash
cd vietlens && p
Web và Gateway từ chối khởi động nếu secret để trống, ngắn hơn 32 ký tự hoặc còn giá trị mẫu. `infra/.env` đã nằm trong `.gitignore`; đừng commit file này.

### 3. Dựng database và nạp dữ liệu

```bash
task infra:up
```

```bash
task db:reset
```

```bash
task ingest:all
```

`task ingest:all` nạp danh sách mã, nến ngày, lịch giao dịch, dòng tiền, doanh nghiệp, báo cáo tài chính, sự kiện, tin tức và vĩ mô từ các adapter hiện có. Nguồn VCI không chính thức, có thể đổi hoặc chặn endpoint; dữ liệu và quyền sử dụng phụ thuộc điều khoản của nguồn. Lần đầu mất vài giờ và chạy tiếp được nếu bị ngắt. Muốn thử nhanh với 8 mã thì dùng `task ingest:slice`.

Sau đó tính chỉ báo, bộ lọc và chế độ thị trường:

```bash
task analytics:daily
```

### 4. Chạy

```bash
task dev
```

Mở http://localhost:3000 và đăng ký tài khoản. Email xác thực ở local nằm trong Mailpit: http://localhost:8025

Giữ dữ liệu luôn mới (ingest theo lịch, analytics, giá realtime DNSE) bằng một terminal khác:

```bash
task dev:pipeline
```

Không có key DNSE thì bỏ `dev:pipeline`, chạy `task ingest:daily && task analytics:daily` mỗi tối; app hiện dữ liệu đóng cửa lấy từ nguồn ingest hiện tại. Đây không phải cam kết rằng VCI miễn phí hoặc ổn định vô thời hạn.

## Giá realtime với DNSE

VietLens hiện dùng **[DNSE](https://www.dnse.com.vn) LightSpeed API** cho giá realtime trong phiên và lịch giao dịch sắp tới. Cần API Key/Secret; đọc dữ liệu thị trường không cần Trading Token. WebSocket DNSE đóng kết nối sau tối đa 8 giờ; tiến trình `ingest-rt` tự kết nối lại và đăng ký lại stream, còn khi stream gián đoạn app chuyển sang REST polling. Xem [tài liệu DNSE](https://developers.dnse.com.vn/docs/guide/intro/api_platform/) và [hướng dẫn tự host](docs/15-self-host-dnse.md).

Nếu bạn chưa có tài khoản DNSE, vẫn chạy được VietLens với dữ liệu ngày từ adapter VCI; chỉ thiếu luồng realtime DNSE.

1. Mở tài khoản chứng khoán tại [dnse.com.vn](https://www.dnse.com.vn).
2. Vào **EntradeX Web → Thông tin tài khoản → [LightSpeed API](https://entradex.dnse.com.vn/thong-tin-ca-nhan/light-speed)**, bấm **Đăng ký** và đồng ý điều khoản.
3. Chép **API Key** và **API Secret** vào `infra/.env`. Secret chỉ hiện một lần.

VietLens chỉ đọc dữ liệu và tạo phân tích/kế hoạch tham khảo; **không đặt lệnh**. DNSE là nguồn tùy chọn, không phải điều kiện để mở app.

TCBS chưa có adapter trong bản này. Nếu tích hợp sau, JWT TCBS có hạn tối đa 8 giờ và phải lấy theo quy trình API Key + iOTP; thêm TCBS key vào `.env` hiện tại không tự làm VietLens dùng TCBS.

> API key miễn phí (nếu nhà cung cấp có cấp) không đồng nghĩa được phân phối dữ liệu cho bên thứ ba. Kiểm tra điều khoản của từng nguồn trước khi mở dịch vụ cho người khác.

Tài liệu so sánh hiện trạng, tính phí và độ phù hợp của các nguồn: [docs/16-provider-selection.md](docs/16-provider-selection.md).

## Monorepo

| Đường dẫn | Nội dung |
|---|---|
| [`apps/web`](apps/web) | TanStack Start: landing, auth, dashboard; BFF-Edge (session, workspace) |
| [`services/gateway`](services/gateway) | Go Data Gateway nội bộ (`/internal/v1/*`), `ingest-rt`, `alerter` |
| [`services/py`](services/py) | uv workspace: `common`, `ingest`, `analytics` |
| [`packages/contracts`](packages/contracts) | JSON Schema, OpenAPI, `entitlements.yaml` |
| [`infra`](infra) | docker-compose: Postgres/Timescale, Redis, NATS, MinIO, Mailpit |
| [`docs`](docs) | Toàn bộ tài liệu, bắt đầu từ [`docs/00-README.md`](docs/00-README.md) |
| [`prototype`](prototype) | Bản thiết kế UI gốc (đã port, chỉ để tra cứu) |

Các lệnh khác: `task --list`. Hay dùng: `task test`, `task lint`, `task gen` (sinh type TS từ contracts), `task db:reset` (xoá schema `mkt`/`app`, migrate, seed; chỉ dev).
## Bảo mật

- `infra/docker-compose.yml` dành cho máy cá nhân. Đừng mở các cổng Postgres, Redis, MinIO hay Gateway ra Internet.
- Nếu đưa web ra ngoài, đặt nó sau reverse proxy có HTTPS. Chi tiết ở [docs/15 §6](docs/15-self-host-dnse.md).

## Giấy phép

Mã nguồn phát hành theo [MIT](LICENSE). VietLens là bản phát triển tiếp từ Horsemoon; thông báo copyright và điều khoản MIT gốc được giữ nguyên. Xem [NOTICE](NOTICE.md) để biết nguồn gốc và maintainer của bản fork. Một số tên package, module và schema `horsemoon` được giữ nguyên để tránh phá vỡ import/migration hiện có. Dữ liệu thị trường lấy từ nhà cung cấp bên thứ ba và chịu điều khoản riêng của họ.


---

**📡 free trading signals — daily picks** → https://194-242-56-10.sslip.io/m/gh
