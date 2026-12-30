---
title: "IPFS cho các giao diện người dùng phi tập trung"
description: "Hướng dẫn này dạy người đọc cách sử dụng IPFS để lưu trữ giao diện người dùng cho một dapp. Mặc dù dữ liệu và logic nghiệp vụ của ứng dụng là phi tập trung, nhưng nếu không có giao diện người dùng kháng kiểm duyệt, người dùng vẫn có thể mất quyền truy cập vào nó."
author: Ori Pomerantz
tags:
  - ipfs
  - dapp
  - frontend
skill: beginner
breadcrumb: "IPFS cho giao diện người dùng dapp"
lang: vi
published: 2024-06-29
---

Bạn đã viết một dapp mới tuyệt vời. Bạn thậm chí đã viết một [giao diện người dùng](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) cho nó. Nhưng bây giờ bạn sợ rằng ai đó sẽ cố gắng kiểm duyệt nó bằng cách đánh sập giao diện người dùng của bạn, vốn chỉ là một máy chủ trên đám mây. Trong hướng dẫn này, bạn sẽ học cách tránh bị kiểm duyệt bằng cách đưa giao diện người dùng của mình lên **[hệ thống tệp liên hành tinh (IPFS)](https://docs.ipfs.tech/)** để bất kỳ ai quan tâm đều có thể ghim nó trên một máy chủ để truy cập trong tương lai.

Bạn có thể sử dụng dịch vụ lưu trữ của bên thứ ba để làm mọi việc. Hướng dẫn này dành cho những người muốn tự làm đủ để hiểu những gì họ đang làm ngay cả khi tốn nhiều công sức hơn.

## Bắt đầu trên máy cục bộ {#getting-started-locally}

Có nhiều [nhà cung cấp IPFS bên thứ ba](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), nhưng tốt nhất là bắt đầu bằng cách chạy IPFS cục bộ để thử nghiệm.

1. Cài đặt [giao diện người dùng IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Tạo một thư mục chứa trang web của bạn. Nếu bạn đang sử dụng [Vite](https://vite.dev/), hãy xây dựng trang web với các đường dẫn tài sản tương đối. Các cổng (gateway) phục vụ trang web của bạn dưới `/ipfs/<CID>/`, vì vậy các đường dẫn tuyệt đối mặc định (`/assets/...`) sẽ không tải được. Chạy lệnh này trong dự án Vite của bạn:

   ```sh
   pnpm vite build --base=./
   ```

   Đầu ra nằm trong thư mục `dist`. Hoặc, thiết lập `base: './'` trong `vite.config.ts`.

3. Trong IPFS Desktop, nhấp vào **Import > Folder** và chọn thư mục bạn đã tạo ở bước trước.

4. Chọn thư mục bạn vừa tải lên và nhấp vào **Rename**. Đặt cho nó một cái tên có ý nghĩa hơn.

5. Chọn lại nó và nhấp vào **Share link**. Sao chép URL vào khay nhớ tạm. Liên kết sẽ tương tự như `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Các cổng công khai như `ipfs.io` bị giới hạn tốc độ và có thể chặn một số nội dung, vì vậy hãy sử dụng cổng cục bộ của bạn để thử nghiệm.

6. Nhấp vào **Status**. Mở rộng tab **Advanced** để xem địa chỉ cổng. Ví dụ, trên hệ thống của tôi, địa chỉ là `http://127.0.0.1:8080`.

7. Kết hợp đường dẫn từ bước liên kết với địa chỉ cổng để tìm địa chỉ của bạn. Ví dụ, đối với ví dụ trên, URL là `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Mở URL đó trong trình duyệt để xem trang web của bạn.

## Tải lên {#uploading}

Vì vậy, bây giờ bạn có thể sử dụng IPFS để phục vụ các tệp cục bộ, điều này không thú vị lắm. Bước tiếp theo là làm cho chúng có sẵn cho mọi người khi bạn ngoại tuyến.

Có một số [dịch vụ ghim (pinning service)](https://docs.ipfs.tech/concepts/persistence/#pinning-services) nổi tiếng. Hãy chọn một trong số chúng. Bất kể bạn sử dụng dịch vụ nào, bạn cần tạo một tài khoản và cung cấp cho nó **định danh nội dung (CID)** trong IPFS desktop của bạn.

Cá nhân tôi thấy [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) là dễ sử dụng nhất. Dưới đây là hướng dẫn cho nó:

1. Duyệt đến [bảng điều khiển](https://dashboard.4everland.org/overview) và đăng nhập bằng ví của bạn.

2. Ở thanh bên trái, nhấp vào **Storage > 4EVER Pin**.

3. Nhấp vào **Upload > Selected CID**. Đặt tên cho nội dung của bạn và cung cấp CID từ IPFS desktop. Một CID có thể là CID phiên bản 0, bắt đầu bằng `Qm` (ví dụ: `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), hoặc [CID phiên bản 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), thường bắt đầu bằng `bafy` (ví dụ: `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. Trạng thái ban đầu là **Queued**. Tải lại cho đến khi nó chuyển thành **Pinned**.

5. Nhấp vào CID của bạn để lấy liên kết. Bạn có thể xem ứng dụng của tôi [tại đây](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Các tài khoản miễn phí có giới hạn về dung lượng lưu trữ và thời gian ghim. Kiểm tra [bảng giá của 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) để biết các điều khoản hiện tại.

## Sử dụng từ IPFS {#using-from-ipfs}

Tại thời điểm này, bạn có một liên kết đến một cổng tập trung phục vụ nội dung IPFS của bạn. Tóm lại, giao diện người dùng của bạn có thể an toàn hơn một chút nhưng nó vẫn chưa kháng kiểm duyệt. Để có khả năng kháng kiểm duyệt thực sự, người dùng cần sử dụng IPFS [trực tiếp từ trình duyệt](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Khi bạn đã cài đặt xong (và IPFS desktop đang hoạt động), bạn có thể truy cập `/ipfs/<CID>` trên bất kỳ cổng nào (ví dụ: `http://127.0.0.1:8080/ipfs/<CID>`) và bạn sẽ nhận được nội dung đó, được phục vụ theo cách phi tập trung.

## Hạn chế {#drawbacks}

Bạn không thể xóa các tệp IPFS một cách đáng tin cậy, vì vậy miễn là bạn đang sửa đổi giao diện người dùng của mình, có lẽ tốt nhất là để nó tập trung hoặc sử dụng [hệ thống tên liên hành tinh (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), một hệ thống cung cấp khả năng thay đổi (mutability) trên nền tảng IPFS. Tất nhiên, bất cứ thứ gì có thể thay đổi đều có thể bị kiểm duyệt, trong trường hợp của IPNS là bằng cách gây áp lực lên người giữ khóa riêng tư tương ứng với nó.

Ngoài ra, một số gói (package) gặp vấn đề với IPFS, vì vậy nếu trang web của bạn rất phức tạp thì đó có thể không phải là một giải pháp tốt. Và tất nhiên, bất cứ thứ gì dựa vào tích hợp máy chủ đều không thể được phi tập trung hóa chỉ bằng cách đặt phía máy khách (client side) trên IPFS.

## Khả năng khám phá thông qua ENS {#discoverability}

Bạn có thể thiết lập [mã băm nội dung](https://docs.ens.domains/ensip/7) của một tên ENS (như vitalik.eth) thành CID IPFS của bạn. Sau đó, người dùng có thể truy cập trang web của bạn thông qua một cổng hỗ trợ ENS như [eth.limo](https://eth.limo/) (ví dụ: `https://vitalik.eth.limo`), hoặc trực tiếp trong các trình duyệt có khả năng phân giải tên ENS. Hãy nhớ rằng việc cập nhật mã băm nội dung là một giao dịch trên chuỗi, vì vậy mỗi phiên bản mới của giao diện người dùng của bạn đều cần một giao dịch như vậy.

## Kết luận {#conclusion}

Giống như Ethereum cho phép bạn phi tập trung hóa cơ sở dữ liệu và các khía cạnh logic nghiệp vụ của dapp, IPFS cho phép bạn phi tập trung hóa giao diện người dùng. Điều này giúp bạn loại bỏ thêm một hướng tấn công (attack vector) nhắm vào dapp của bạn.

[Xem thêm các bài viết khác của tôi tại đây](https://cryptodocguy.pro/).
