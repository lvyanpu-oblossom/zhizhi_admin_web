import { defineComponent, ref } from "vue";
import { ElDialog, ElButton, ElMessage } from "element-plus";
import VueImgCutter from "vue-img-cutter";

interface ImgCutterDialogProps {
  visible: boolean;
  imageUrl: string;
  aspectRatio?: number;
}

interface ImgCutterDialogEmits {
  (e: "update:visible", value: boolean): void;
  (e: "confirm", blob: Blob): void;
  (e: "cancel"): void;
}

export default defineComponent({
  name: "ImgCutterDialog",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    imageUrl: {
      type: String,
      default: ""
    },
    aspectRatio: {
      type: Number,
      default: 21 / 9 // 默认21:9比例
    }
  },
  emits: ["update:visible", "confirm", "cancel"],
  setup(props: ImgCutterDialogProps, { emit }: { emit: ImgCutterDialogEmits }) {
    const imgCutterRef = ref();
    // const loading = ref(false);

    // 确认裁剪
    const handleConfirm = async (croppedData: {
      fileName: string;
      blob: Blob;
      base64: string;
      dataURL: string;
    }) => {
      console.log("裁剪完成:", croppedData);

      if (!croppedData.blob) {
        ElMessage.error("裁剪失败，请重试");
        return;
      }

      try {
        // 使用Canvas重新处理图片，确保输出720*1440
        const processedBlob = await processImageToFixedSize(
          croppedData.dataURL
        );
        emit("confirm", processedBlob);
        handleClose();
      } catch (error) {
        console.error("图片处理失败:", error);
        ElMessage.error("图片处理失败，请重试");
      }
    };

    // 使用Canvas处理图片到固定尺寸
    const processImageToFixedSize = (dataURL: string): Promise<Blob> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          try {
            // 创建离屏Canvas
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            if (!ctx) {
              reject(new Error("无法创建Canvas上下文"));
              return;
            }

            // 设置目标尺寸
            const targetWidth = 720;
            const targetHeight = 1440;
            canvas.width = targetWidth;
            canvas.height = targetHeight;

            // 计算图片缩放和裁剪参数
            const imgRatio = img.width / img.height;
            const targetRatio = targetWidth / targetHeight; // 0.5

            let drawWidth, drawHeight, drawX, drawY;

            if (imgRatio > targetRatio) {
              // 图片比目标更宽，以高度为准
              drawHeight = targetHeight;
              drawWidth = drawHeight * imgRatio;
              drawX = (targetWidth - drawWidth) / 2;
              drawY = 0;
            } else {
              // 图片比目标更高，以宽度为准
              drawWidth = targetWidth;
              drawHeight = drawWidth / imgRatio;
              drawX = 0;
              drawY = (targetHeight - drawHeight) / 2;
            }

            // 清空画布并绘制图片
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, targetWidth, targetHeight);
            ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

            // 转换为Blob
            canvas.toBlob(
              blob => {
                if (blob) {
                  resolve(blob);
                } else {
                  reject(new Error("Canvas转换失败"));
                }
              },
              "image/png",
              1.0
            );
          } catch (error) {
            reject(error);
          }
        };

        img.onerror = () => reject(new Error("图片加载失败"));
        img.src = dataURL;
      });
    };

    // 取消裁剪
    const handleCancel = () => {
      emit("cancel");
      handleClose();
    };

    // 关闭对话框
    const handleClose = () => {
      emit("update:visible", false);
    };

    // 打开裁剪器
    const openImgCutter = () => {
      if (imgCutterRef.value && props.imageUrl) {
        imgCutterRef.value.handleOpen({
          name: "banner-image",
          src: props.imageUrl
        });
      }
    };

    // 监听对话框显示状态
    const handleDialogOpen = () => {
      if (props.imageUrl) {
        // 延迟打开裁剪器，确保对话框已完全渲染
        setTimeout(() => {
          openImgCutter();
        }, 100);
      }
    };

    return () => (
      <ElDialog
        modelValue={props.visible}
        onUpdate:modelValue={(value: boolean) => emit("update:visible", value)}
        title="图片裁剪"
        width="900px"
        beforeClose={handleClose}
        append-to-body
        onOpened={handleDialogOpen}
        v-slots={{
          footer: () => (
            <div class="dialog-footer">
              <ElButton onClick={handleCancel}>取 消</ElButton>
            </div>
          )
        }}
      >
        <div class="img-cutter-container" align="center">
          <VueImgCutter
            ref={imgCutterRef}
            label=""
            rate="1:2"
            boxWidth="300"
            boxHeight="400"
            cutWidth={720}
            cutHeight={1440}
            sizeChange={true}
            moveAble={true}
            moveBox={true}
            imgMove={true}
            originalGraph={false}
            tool={true}
            toolBgc="none"
            isModal={false}
            lockScroll={false}
            scaleAble={true}
            rotateAble={true}
            previewMode={false}
            mode="over"
            fit="'cover'"
            quality={1}
            format="png"
            centerBox={true}
            imgMove={true}
            onCutDown={handleConfirm}
          />
        </div>
      </ElDialog>
    );
  }
});
