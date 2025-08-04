<template>
  <div class="weather-warning-container">
    <div class="page-header">
      <h1>气象预警信息</h1>
      <p class="update-time">最后更新时间: {{ lastUpdateTime }}</p>
    </div>

    <!-- 预警统计卡片 -->
    <div class="warning-stats">
      <el-card v-for="stat in warningStats" :key="stat.level" class="stat-card">
        <div class="stat-icon" :style="{ backgroundColor: stat.color }"></div>
        <div class="stat-info">
          <h3>{{ stat.name }}</h3>
          <p>{{ stat.count }}条预警</p>
        </div>
      </el-card>
    </div>

    <!-- 预警列表 -->
    <el-card class="warning-list-card">
      <el-table :data="warningList" stripe border>
        <el-table-column prop="type" label="预警类型" width="120"></el-table-column>
        <el-table-column prop="level" label="预警级别" width="100">
          <template #default="scope">
            <el-tag :type="getTagType(scope.row.level)">{{ scope.row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="area" label="影响区域" width="180"></el-table-column>
        <el-table-column prop="issueTime" label="发布时间" width="160"></el-table-column>
        <el-table-column prop="validTime" label="有效期至" width="160"></el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="scope">
            <el-button type="text" @click="showDetail(scope.row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 预警详情弹窗 -->
    <el-dialog v-model="detailVisible" title="预警详情" width="60%">
      <div v-if="currentWarning" class="warning-detail">
        <div class="detail-header">
          <h2>{{ currentWarning.type }} - {{ currentWarning.level }}</h2>
          <p>发布单位: {{ currentWarning.issuer }}</p>
        </div>
        <div class="detail-content">
          <p>{{ currentWarning.content }}</p>
        </div>
        <div class="detail-meta">
          <p>发布时间: {{ currentWarning.issueTime }}</p>
          <p>有效期至: {{ currentWarning.validTime }}</p>
          <p>影响区域: {{ currentWarning.area }}</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// 预警级别类型定义
interface WarningLevel {
  name: string;
  level: string;
  color: string;
  count: number;
}

// 预警信息类型定义
interface WarningInfo {
  id: number;
  type: string;
  level: string;
  area: string;
  issueTime: string;
  validTime: string;
  issuer: string;
  content: string;
}

// 模拟预警统计数据
const warningStats: WarningLevel[] = [
  { name: '红色预警', level: '红色', color: '#f5222d', count: 2 },
  { name: '橙色预警', level: '橙色', color: '#fa8c16', count: 5 },
  { name: '黄色预警', level: '黄色', color: '#faad14', count: 8 },
  { name: '蓝色预警', level: '蓝色', color: '#1890ff', count: 12 },
];

// 模拟预警列表数据
const warningList: WarningInfo[] = [
  {
    id: 1,
    type: '暴雨',
    level: '红色',
    area: '北京市全区',
    issueTime: '2023-07-20 08:30',
    validTime: '2023-07-20 18:30',
    issuer: '北京市气象局',
    content: '预计未来3小时内，北京市将出现特大暴雨，累计降雨量将达100毫米以上，可能引发城市内涝和山洪地质灾害，请市民尽量减少外出，远离山区和河道。'
  },
  {
    id: 2,
    type: '高温',
    level: '橙色',
    area: '华北地区',
    issueTime: '2023-07-20 09:15',
    validTime: '2023-07-21 18:00',
    issuer: '中央气象台',
    content: '预计未来24小时，华北地区最高气温将达37℃以上，部分地区可达40℃，请注意防暑降温，避免长时间户外活动。'
  },
  // 可添加更多模拟数据...
];

// 页面状态变量
const lastUpdateTime = ref('2023-07-20 10:00');
const detailVisible = ref(false);
const currentWarning = ref<WarningInfo | null>(null);

// 方法
const getTagType = (level: string): string => {
  switch(level) {
    case '红色': return 'danger';
    case '橙色': return 'warning';
    case '黄色': return 'primary';
    case '蓝色': return 'info';
    default: return 'default';
  }
};

const showDetail = (warning: WarningInfo) => {
  currentWarning.value = warning;
  detailVisible.value = true;
};
</script>

<style scoped lang="scss">
.weather-warning-container {
  padding: var(--app-content-padding);
  background-color: var(--app-content-bg-color);
  min-height: calc(100vh - var(--top-header-height) - var(--app-footer-height));
}

.page-header {
  margin-bottom: 20px;
  h1 {
    margin-bottom: 8px;
    color: #333;
  }
  .update-time {
    color: #666;
    font-size: 14px;
  }
}

.warning-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;

  .stat-card {
    flex: 1;
    min-width: 150px;
    display: flex;
    align-items: center;
    padding: 16px;

    .stat-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      margin-right: 12px;
    }

    .stat-info {
      h3 {
        font-size: 16px;
        margin-bottom: 4px;
      }
      p {
        color: #666;
        font-size: 14px;
      }
    }
  }
}

.warning-list-card {
  .el-table {
    width: 100%;
  }
}

.warning-detail {
  .detail-header {
    margin-bottom: 16px;
    border-bottom: 1px solid #eee;
    padding-bottom: 12px;
    h2 {
      margin-bottom: 8px;
      color: #333;
    }
  }

  .detail-content {
    margin-bottom: 20px;
    line-height: 1.6;
    color: #444;
  }

  .detail-meta {
    font-size: 14px;
    color: #666;
    p {
      margin-bottom: 8px;
    }
  }
}
</style>
