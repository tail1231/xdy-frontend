import { useState, useEffect, useRef } from "react";
import { PageContainer } from "@ant-design/pro-components";
import { Card, DatePicker, Radio, Space } from "antd";
import type { ECharts } from "echarts";
import { getOrder } from "@/services/order";
import dayjs from "dayjs";
import * as echarts from "echarts";
import to from "await-to-js";

const { RangePicker } = DatePicker;

const Dashboard = () => {
  const [activeTabKey, setActiveTabKey] = useState("tab1");
  const [dateRange, setDateRange] = useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null]
  >([dayjs().startOf("year"), dayjs().endOf("year")]);
  const [viewType, setViewType] = useState<string>("4"); // 默认本年
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<ECharts | null>(null);

  const tablist = [
    {
      key: "tab1",
      tab: "销售额",
    },
  ];

  const contentList: Record<string, React.ReactNode> = {
    tab1: <div ref={chartRef} style={{ width: "100%", height: "400px" }} />,
  };

  // 处理时间范围选择
  const handleTimeRangeChange = (e: any) => {
    const value = e.target.value;
    setViewType(value); // 更新视图类型状态
    const today = dayjs();
    let startDate: dayjs.Dayjs;
    let endDate: dayjs.Dayjs;

    switch (value) {
      case "1": // 今日
        startDate = today;
        endDate = today;
        break;
      case "2": // 本周
        // 获取本周一 (正确处理周日为一周开始的情况)
        startDate = today.startOf("week");
        // 如果今天是周日，startOf('week')会返回当前日期，需要减1天得到上周一
        if (startDate.day() === 0) {
          startDate = startDate.subtract(1, "day");
        }
        // 获取本周末 (周日)
        endDate = startDate.add(6, "day");
        break;
      case "3": // 本月
        startDate = today.startOf("month");
        endDate = today.endOf("month");
        break;
      case "4": // 本年
        startDate = today.startOf("year");
        endDate = today.endOf("year");
        break;
      default:
        startDate = today;
        endDate = today;
    }

    setDateRange([startDate, endDate]);
  };

  const tabBarExtraContent = () => {
    return (
      <Space size="large">
        <Radio.Group
          defaultValue="4"
          buttonStyle="solid"
          onChange={handleTimeRangeChange}
        >
          <Radio.Button value="1">今日</Radio.Button>
          <Radio.Button value="2">本周</Radio.Button>
          <Radio.Button value="3">本月</Radio.Button>
          <Radio.Button value="4">本年</Radio.Button>
        </Radio.Group>
        <RangePicker
          value={dateRange}
          onChange={(dates) => setDateRange(dates || [null, null])}
        />
      </Space>
    );
  };

  const onTab1Change = (key: string) => {
    setActiveTabKey(key);
  };

  // 初始化图表
  const initChart = () => {
    if (chartRef.current && !chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
      // 设置图表尺寸自适应
      window.addEventListener("resize", () => {
        chartInstance.current?.resize();
      });
    }
    updateChart([], viewType);
  };

  // 更新图表
  const updateChart = (data: { date: string; sales: number }[], viewType: string = "4") => {
    const option = {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "shadow",
        },
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: data.map((item) => item.date),
        axisLabel: {
          interval: 0,
          // 今日视图不旋转，本周视图标度较少不旋转，本月和本年根据数据量决定
          rotate:0,
          formatter: function (value: any) {
            // 根据数据长度判断可能的时间类型
            if (value.length === 10 && value.includes('-')) {
              // YYYY-MM-DD格式，转换为MM-DD
              const mmdd = value.substring(5);
              // 根据视图类型进一步格式化
              if (viewType === '3') { // 月视图
                return mmdd.substring(3); // 只展示DD
              } else { // 年视图或其他
                return mmdd; // 保持MM-DD
              }
            } else if (value.length === 2) {
              // 可能是月份(MM)或日期(DD)
              // 如果是本年视图，数据长度通常为12
              if (data.length <= 12) {
                return `${value}月`; // 月份添加"月"字
              } else {
                return `${value}日`; // 日期添加"日"字
              }
            } else if (value.length === 5) {
              // MM-DD格式
              if (viewType === '3') { // 月视图
                return value.substring(3); // 只展示DD
              } else { // 年视图或其他
                return value; // 保持MM-DD
              }
            } else {
              return value; // 其他格式保持不变
            }
          },
        },
      },
      yAxis: {
        type: "value",
        name: "",
      },
      series: [
        {
          name: "销量",
          type: "bar",
          data: data.map((item) => item.sales),
          itemStyle: {
            color: "#1890ff",
          },
          emphasis: {
            itemStyle: {
              color: "#40a9ff",
            },
          },
          barWidth: "60%",
        },
      ],
    };

    if (chartInstance.current) {
      chartInstance.current.setOption(option);
    }
  };

  // 初始化订单销量数据
  const initOrderSalesNum = async () => {
    const [, res] = await to(
      getOrder({
        noPagination: true,
        startDate: dateRange[0]?.format('YYYY-MM-DD'),
        endDate: dateRange[1]?.format('YYYY-MM-DD'),
      })
    );

    if (res?.data?.list) {
      // 按 purchaseTime 排序
      const sortedOrders = [...res.data.list].sort((a, b) => {
        return new Date(a.purchaseTime).getTime() - new Date(b.purchaseTime).getTime();
      });

      // 按日期统计销量
      const salesByDate: { [key: string]: number } = {};
      sortedOrders.forEach(order => {
        // 提取日期部分（去除时间）
        const date = order.purchaseTime.split(' ')[0];
        if (salesByDate[date]) {
          salesByDate[date] += order.quantity;
        } else {
          salesByDate[date] = order.quantity;
        }
      });

      // 构建图表数据
      const chartData = Object.keys(salesByDate).map(date => ({
        date,
        sales: salesByDate[date]
      }));

      console.log("处理后的销量数据", chartData);
      updateChart(chartData, viewType);
    } else {
      console.error("获取订单数据失败或数据格式不正确");
    }
  };

  // 监听日期范围变化
  useEffect(() => {
    initOrderSalesNum();
  }, [dateRange]);

  // 组件挂载时初始化图表
  useEffect(() => {
    initChart();
    return () => {
      // 组件卸载时销毁图表
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, []);

  return (
    <PageContainer>
      <Card
        style={{ width: "100%" }}
        tabList={tablist}
        activeTabKey={activeTabKey}
        tabBarExtraContent={tabBarExtraContent()}
        tabProps={{
          size: "middle",
        }}
        onTabChange={onTab1Change}
      >
        {contentList[activeTabKey]}
      </Card>
    </PageContainer>
  );
};

export default Dashboard;
