import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Flex, Loader } from '@strapi/design-system';

const HomePage = () => {
  const [stats, setStats] = useState({
    orders: 0,
    products: 0,
    customers: 0,
    boxes: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // محاكاة جلب البيانات (يمكنك ربطها بـ API لاحقاً)
    setTimeout(() => {
      setStats({
        orders: 12,
        products: 45,
        customers: 89,
        boxes: 6,
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <Box padding={8} background="neutral100">
        <Flex justifyContent="center">
          <Loader>جاري تحميل البيانات...</Loader>
        </Flex>
      </Box>
    );
  }

  return (
    <Box padding={8}>
      {/* عنوان الصفحة */}
      <Box marginBottom={6}>
        <Typography variant="alpha" as="h1" style={{ color: '#f78b9b', fontSize: '32px' }}>
          ✨ مرحباً بك في LILIES
        </Typography>
        <Typography variant="epsilon" textColor="neutral600" style={{ marginTop: '8px' }}>
          لوحة تحكم متجر مستحضرات التجميل
        </Typography>
      </Box>

      {/* بطاقات الإحصائيات السريعة */}
      <Grid gap={4} style={{ marginBottom: '32px' }}>
        {/* الطلبات */}
        <Grid.Item col={3} xs={12} s={6}>
          <Box
            padding={6}
            hasRadius
            background="neutral0"
            shadow="filterShadow"
            style={{ borderTop: '4px solid #f78b9b' }}
          >
            <Typography variant="delta" style={{ color: '#f78b9b', marginBottom: '8px' }}>
              📦 الطلبات
            </Typography>
            <Typography variant="alpha" style={{ fontSize: '36px', fontWeight: 'bold' }}>
              {stats.orders}
            </Typography>
            <Typography variant="pi" textColor="neutral600">
              طلب جديد اليوم
            </Typography>
          </Box>
        </Grid.Item>

        {/* المنتجات */}
        <Grid.Item col={3} xs={12} s={6}>
          <Box
            padding={6}
            hasRadius
            background="neutral0"
            shadow="filterShadow"
            style={{ borderTop: '4px solid #f78b9b' }}
          >
            <Typography variant="delta" style={{ color: '#f78b9b', marginBottom: '8px' }}>
              🛍️ المنتجات
            </Typography>
            <Typography variant="alpha" style={{ fontSize: '36px', fontWeight: 'bold' }}>
              {stats.products}
            </Typography>
            <Typography variant="pi" textColor="neutral600">
              منتج في المتجر
            </Typography>
          </Box>
        </Grid.Item>

        {/* العملاء */}
        <Grid.Item col={3} xs={12} s={6}>
          <Box
            padding={6}
            hasRadius
            background="neutral0"
            shadow="filterShadow"
            style={{ borderTop: '4px solid #f78b9b' }}
          >
            <Typography variant="delta" style={{ color: '#f78b9b', marginBottom: '8px' }}>
              👥 العملاء
            </Typography>
            <Typography variant="alpha" style={{ fontSize: '36px', fontWeight: 'bold' }}>
              {stats.customers}
            </Typography>
            <Typography variant="pi" textColor="neutral600">
              عميل مسجل
            </Typography>
          </Box>
        </Grid.Item>

        {/* البوكسات */}
        <Grid.Item col={3} xs={12} s={6}>
          <Box
            padding={6}
            hasRadius
            background="neutral0"
            shadow="filterShadow"
            style={{ borderTop: '4px solid #f78b9b' }}
          >
            <Typography variant="delta" style={{ color: '#f78b9b', marginBottom: '8px' }}>
              🎁 البوكسات
            </Typography>
            <Typography variant="alpha" style={{ fontSize: '36px', fontWeight: 'bold' }}>
              {stats.boxes}
            </Typography>
            <Typography variant="pi" textColor="neutral600">
              بوكس جاهز
            </Typography>
          </Box>
        </Grid.Item>
      </Grid>

      {/* روابط سريعة */}
      <Box
        padding={6}
        hasRadius
        background="primary100"
        style={{ marginTop: '24px' }}
      >
        <Typography variant="delta" style={{ color: '#f78b9b', marginBottom: '16px' }}>
          ⚡ روابط سريعة
        </Typography>
        <Grid gap={4}>
          <Grid.Item col={3}>
            <a href="/admin/content-manager/collectionType/api::product.product" style={{ textDecoration: 'none' }}>
              <Box padding={4} hasRadius background="white" style={{ textAlign: 'center' }}>
                <Typography variant="pi" style={{ color: '#f78b9b' }}>➕ إضافة منتج</Typography>
              </Box>
            </a>
          </Grid.Item>
          <Grid.Item col={3}>
            <a href="/admin/content-manager/collectionType/api::order.order" style={{ textDecoration: 'none' }}>
              <Box padding={4} hasRadius background="white" style={{ textAlign: 'center' }}>
                <Typography variant="pi" style={{ color: '#f78b9b' }}>📋 عرض الطلبات</Typography>
              </Box>
            </a>
          </Grid.Item>
          <Grid.Item col={3}>
            <a href="/admin/content-manager/collectionType/api::box.box" style={{ textDecoration: 'none' }}>
              <Box padding={4} hasRadius background="white" style={{ textAlign: 'center' }}>
                <Typography variant="pi" style={{ color: '#f78b9b' }}>🎁 إدارة البوكسات</Typography>
              </Box>
            </a>
          </Grid.Item>
          <Grid.Item col={3}>
            <a href="/admin/content-manager/collectionType/api::custom-box.custom-box" style={{ textDecoration: 'none' }}>
              <Box padding={4} hasRadius background="white" style={{ textAlign: 'center' }}>
                <Typography variant="pi" style={{ color: '#f78b9b' }}>✨ البوكسات المخصصة</Typography>
              </Box>
            </a>
          </Grid.Item>
        </Grid>
      </Box>

      {/* ملاحظة */}
      <Box marginTop={6} padding={4} background="neutral100" hasRadius>
        <Typography variant="pi" textColor="neutral600">
          💡 يمكنك تخصيص هذه الصفحة بإضافة إحصائيات حقيقية من قاعدة البيانات لاحقاً
        </Typography>
      </Box>
    </Box>
  );
};

export default HomePage;