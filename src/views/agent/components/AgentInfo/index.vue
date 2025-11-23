<template>
  <div class="flex gap-[30px]">
    <div class="w-[50%] max-h-[calc(100vh-200px)]">
      <el-scrollbar class="px-[20px]">
        <div class="flex flex-col gap-[30px]">
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
              角色姓名
            </div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.name || "-" }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">性别</div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ agentSexMap[info?.sex]?.label || info?.sex || "--" }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">简介</div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.desc || "--" }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
              经典台词
            </div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.classic_lines || "--" }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">年龄</div>
            <div v-if="info?.extra?.age" class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.age || "--" }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">身高</div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.height || "--" }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">生日</div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.birthday || "--" }}
            </div>
          </div>
          <div class="leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
              角色图片
            </div>
            <div class="flex items-center justify-center gap-[20px]">
              <div
                class="rounded-[10px] bg-[#dedede] overflow-hidden flex shrink-0"
              >
                <el-image
                  :src="OSS_DOMAIN + info?.extra?.agent_img?.avatar"
                  class="object-contain w-25 h-25"
                  fit="contain"
                  :preview-src-list="[
                    OSS_DOMAIN + info?.extra?.agent_img?.avatar
                  ]"
                />
              </div>
              <div
                class="rounded-[10px] bg-[#dedede] overflow-hidden flex shrink-0"
              >
                <el-image
                  :src="OSS_DOMAIN + info?.extra?.agent_img?.portrait"
                  class="object-contain w-25 h-33.25"
                  fit="contain"
                  :preview-src-list="[
                    OSS_DOMAIN + info?.extra?.agent_img?.portrait
                  ]"
                />
              </div>
              <div
                class="rounded-[10px] bg-[#dedede] overflow-hidden flex shrink-0"
              >
                <el-image
                  :src="OSS_DOMAIN + info?.extra?.agent_img?.background"
                  class="object-contain w-25 h-50"
                  fit="contain"
                  :preview-src-list="[
                    OSS_DOMAIN + info?.extra?.agent_img?.background
                  ]"
                />
              </div>
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
              数字人图片
            </div>
            <div class="rounded-[10px] bg-[#dedede] overflow-hidden flex">
              <el-image
                :src="OSS_DOMAIN + info?.extra?.digital_human_img"
                class="object-contain w-25 h-50"
                fit="contain"
                :preview-src-list="[
                  OSS_DOMAIN + info?.extra?.digital_human_img
                ]"
              />
            </div>
          </div>
          <template v-if="info?.extra?.prompt_type === 'write'">
            <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                角色身份
              </div>
              <div class="text-[14px] text-[#3A3A3A]">
                {{ info?.extra?.write_mode?.type }}
              </div>
            </div>
            <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                性格特点
              </div>
              <div class="text-[14px] text-[#3A3A3A]">
                {{ info?.extra?.write_mode?.personality }}
              </div>
            </div>

            <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                外貌穿着
              </div>
              <div class="text-[14px] text-[#3A3A3A]">
                {{ info?.extra?.write_mode?.appearance }}
              </div>
            </div>
            <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                重要规则
              </div>
              <div class="text-[14px] text-[#3A3A3A]">
                {{ info?.extra?.write_mode?.goal }}
              </div>
            </div>
            <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                背景故事
              </div>
              <div class="text-[14px] text-[#3A3A3A]">
                {{ info?.extra?.write_mode?.background }}
              </div>
            </div>
            <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                语言风格
              </div>
              <div class="text-[14px] text-[#3A3A3A]">
                {{ info?.extra?.write_mode?.language_style }}
              </div>
            </div>
            <!-- <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                世界观
              </div>
              <div class="text-[14px] text-[#3A3A3A]">
                {{ info?.extra?.write_mode?.worldview }}
              </div>
            </div> -->
          </template>
          <template v-else>
            <div class="flex gap-[24px] leading-[24px]">
              <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
                主角色信息
              </div>

              <div
                class="text-[14px] text-[#3A3A3A]"
                v-html="info?.extra?.prompt_mode?.prompt.replace(/\n/g, '<br>')"
              />
            </div>
          </template>
          <el-divider content-position="left">高阶设定</el-divider>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
              世界观
            </div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.advanced_settings?.worldview }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
              对话示例
            </div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.advanced_settings?.dialog_example }}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[60px] text-[14px] text-[#969696] shrink-0">
              人物关系
            </div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ info?.extra?.advanced_settings?.character_relation }}
            </div>
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div class="w-[50%] max-h-[calc(100vh-200px)]">
      <el-scrollbar class="px-[20px]">
        <div class="flex flex-col gap-[30px]">
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">标签选择</div>
            <div class="flex gap-2 flex-wrap">
              <template v-if="info?.extra?.tags?.length">
                <el-tag
                  v-for="item in info?.extra?.tags"
                  :key="item"
                  type="primary"
                >
                  {{ item }}
                </el-tag>
              </template>
              <span v-else>--</span>
            </div>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">角色群组选择</div>
            <div class="flex gap-2 flex-wrap">
              <el-tag v-if="info?.extra?.group" type="primary">
                {{ info?.extra?.group }}
              </el-tag>
              <span v-else>--</span>
            </div>
          </div>

          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">声音音色选择</div>
            <audio
              :src="
                OSS_DOMAIN +
                '/character_timbres/' +
                info?.extra?.voice_tone +
                '.mp3'
              "
              controls
              :defaultPlaybackRate="info.extra.voice_speed"
              :playbackRate="info.extra.voice_speed"
            />
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">BGM</div>
            <div class="flex flex-col gap-2">
              <audio
                v-for="(item, index) in info?.extra?.bgm"
                :key="index"
                :src="OSS_DOMAIN + '/bgm/' + item + '.mp3'"
                controls
              />
            </div>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">开场白</div>
            <p class="text-[14px] text-[#3A3A3A]">
              开场白：{{ info?.extra?.prolog.setting || "--" }}
            </p>
            <p
              v-for="(item, index) in info?.extra?.prolog.list"
              :key="index"
              class="text-[14px] text-[#3A3A3A]"
            >
              开场白回答{{ index + 1 }}：{{ item || "--" }}
            </p>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">追问设置</div>
            <p class="text-[14px] text-[#3A3A3A]">
              {{ agentQuestionMap[info?.extra?.question] }}
            </p>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">
              用户扮演角色设定（人物面具）
            </div>
            <div class="flex flex-col gap-[10px]">
              <el-link
                v-for="(item, index) in info?.extra?.user_agents"
                :key="index"
                type="primary"
                :underline="false"
                class="!justify-normal"
                @click="showUserRoleInfo(index)"
              >
                查看第{{ index + 1 }}个用户扮演角色设定
              </el-link>
              <span v-if="!info?.extra?.user_agents?.length">--</span>
            </div>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">
              首次默认使用对话面具
            </div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{
                (info?.extra?.first_dialog_mask ?? -1) === -1
                  ? "首次对话不使用面具"
                  : `第${info?.extra?.first_dialog_mask + 1}个用户扮演角色设定`
              }}
            </div>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">记忆碎片</div>
            <p
              v-for="(item, index) in info?.extra?.memory"
              :key="index"
              class="text-[14px] text-[#3A3A3A]"
            >
              第{{ item.drops_index }}次掉落 {{ item.name }}：{{ item.content }}
            </p>
            <span v-if="!info?.extra?.memory?.length">--</span>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">
              通用好感度羁绊关系设定
            </div>
            <div class="flex flex-col gap-[10px]">
              <el-link
                v-for="(item, index) in info?.extra?.reputation"
                :key="index"
                type="primary"
                :underline="false"
                class="!justify-normal"
                @click="showReputationInfo(index)"
              >
                通用羁绊关系{{ index + 1 }}
              </el-link>
            </div>
          </div>
          <!-- <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">等待视频设置</div>
            <div class="flex justify-center">
              <video
                v-if="info?.extra?.agent_waiting_video"
                class="w-1/2"
                :src="info?.extra?.agent_waiting_video"
                controls
              />
              <span v-else>--</span>
            </div>
          </div> -->
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">
              角色主页形象设置
            </div>
            <div class="flex flex-col gap-[10px]">
              <el-link
                v-for="(item, index) in info?.extra?.new_agent_img"
                :key="index"
                type="primary"
                :underline="false"
                class="!justify-normal"
                @click="showImage(item.img, `形象${index + 1}：${item.scene}`)"
              >
                形象{{ index + 1 }}：{{ item.scene }}
              </el-link>
              <span v-if="!info?.extra?.new_agent_img?.length">--</span>
            </div>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">角色插画设置</div>
            <div class="flex flex-col gap-[10px]">
              <el-link
                v-for="(item, index) in info?.extra?.character_illustration"
                :key="index"
                type="primary"
                :underline="false"
                class="!justify-normal"
                @click="showImage(item.img, `插画${index + 1}：${item.name}`)"
              >
                插画{{ index + 1 }}：{{ item.name }}
              </el-link>
              <span v-if="!info?.extra?.character_illustration?.length">
                --
              </span>
            </div>
          </div>
          <div class="flex flex-col gap-[10px] leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">
              智能体使用模型
            </div>
            <div class="flex">
              {{ info?.extra?.agent_model || "--" }}
            </div>
          </div>
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<script lang="tsx" setup>
import { agentQuestionMap, agentSexMap } from "@/enums/agent";
import { TableItemType } from "../../utils/type";
import { addDialog } from "@/components/ReDialog";
import UserRoleInfo from "../UserRoleInfo/index.vue";
import { ElDivider, ElRadio, ElRadioGroup, ElTag } from "element-plus";

const OSS_DOMAIN = import.meta.env.VITE_OSS_DOMAIN;

defineOptions({
  name: "AgentInfo"
});

const props = defineProps({
  info: {
    type: Object as () => TableItemType
  }
});

/**
 * 查看用户扮演角色设定
 */
const showUserRoleInfo = (index: number) => {
  addDialog({
    title: "用户扮演角色设定详情",
    width: "60%",
    contentRenderer() {
      return (
        <UserRoleInfo userRoleInfo={props.info?.extra?.user_agents[index]} />
      );
    },
    hideFooter: true
  });
};

/**
 * 查看图片
 */
const showImage = (img: string, title: string) => {
  addDialog({
    title: title,
    width: "50%",
    contentRenderer() {
      return (
        <div class="w-full h-160 flex justify-center">
          <div class="w-80 h-160 bg-[#dedede] !rounded-[10px]  overflow-hidden flex">
            <img class="object-contain" src={OSS_DOMAIN + img} alt="" />
          </div>
        </div>
      );
    },
    hideFooter: true
  });
};

const showReputationInfo = index => {
  addDialog({
    title: `通用羁绊关系${index + 1}`,
    width: "50%",
    contentRenderer() {
      const info = props.info?.extra?.reputation[index];
      return (
        <div class="w-full flex flex-col gap-4">
          <div class="flex flex-col gap-1 leading-[24px]">
            <div class="text-[14px] text-[#969696] shrink-0">初始好感度</div>
            <div class="bg-[#FFFFFF] overflow-hidden">
              {info?.init_likability ? `level${info?.init_likability}` : "--"}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
              好感度设定
            </div>
            <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
              <ElRadioGroup modelValue={info?.default_setting} disabled={true}>
                <ElRadio value={true}>通用好感度设置</ElRadio>
                <ElRadio value={false}>自定义</ElRadio>
              </ElRadioGroup>
            </div>
          </div>

          {info?.likability_setting?.map((item, index) => (
            <div key={index} class="flex flex-col gap-1 leading-[24px]">
              <div class="w-[140px] text-[14px] text-[#969696] shrink-0">
                {`好感度Level${index === info?.likability_setting.length - 1 ? "4~5" : index + 1}设定`}
              </div>
              <div class="text-[14px] text-[#3A3A3A]">{item}</div>
            </div>
          ))}
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[150px] text-[14px] text-[#969696] shrink-0">
              通用初始关系设定，定义角色是用户的（）
            </div>
            <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
              {info?.unattached}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[150px] text-[14px] text-[#969696] shrink-0">
              自称
            </div>
            <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
              {info?.self_proclaimed || "--"}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[150px] text-[14px] text-[#969696] shrink-0">
              对用户的称呼
            </div>
            <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
              {info?.other_proclaimed || "--"}
            </div>
          </div>
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[150px] text-[14px] text-[#969696] shrink-0">
              角色可选羁绊设定，定义角色是用户的（）
            </div>
            <div class="flex flex-col gap-[12px] bg-[#f5f5f5] p-5 rounded-2xl">
              {info?.bond_relation?.map((item, index) => (
                <div key={index} class="flex flex-col gap-[12px]">
                  <div class="flex gap-[24px] leading-[24px]">
                    <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                      羁绊关系
                    </div>
                    <div class="overflow-hidden">{item.relation}</div>
                  </div>
                  <div class="flex gap-[24px] leading-[24px]">
                    <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                      自称
                    </div>
                    <div class="rounded-[10px]  overflow-hidden">
                      {item?.self_proclaimed || "--"}
                    </div>
                  </div>
                  <div class="flex gap-[24px] leading-[24px]">
                    <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                      对用户的称呼
                    </div>
                    <div class="rounded-[10px]  overflow-hidden">
                      {item?.other_proclaimed || "--"}
                    </div>
                  </div>
                  <div class="flex gap-[24px] leading-[24px]">
                    <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                      好感度羁绊值双满设定
                    </div>
                    <ElRadioGroup
                      modelValue={item.default_setting}
                      disabled={true}
                    >
                      <ElRadio value={true}>通用好感度设置</ElRadio>
                      <ElRadio value={false}>自定义</ElRadio>
                    </ElRadioGroup>
                  </div>
                  <div class="flex gap-[24px] leading-[24px]">
                    <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                      双满设定
                    </div>
                    <div class="overflow-hidden">{item.max_level || "--"}</div>
                  </div>
                  {index !== info?.bond_relation?.length - 1 && <ElDivider />}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    },
    hideFooter: true
  });
};
</script>
